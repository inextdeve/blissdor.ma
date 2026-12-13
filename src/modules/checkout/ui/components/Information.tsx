'use client'

import ButtonPrimary from '@/shared/Button/ButtonPrimary'
import ButtonThird from '@/shared/Button/ButtonThird'
import { Checkbox, CheckboxField } from '@/shared/checkbox'
import { DescriptionDetails, DescriptionList, DescriptionTerm } from '@/shared/description-list'
import { Field, FieldGroup, Fieldset, Label, Legend } from '@/shared/fieldset'
import { Subheading } from '@/shared/heading'
import { Input } from '@/shared/input'
import { Radio, RadioField, RadioGroup } from '@/shared/radio'
import { useTRPC } from '@/trpc/client'
import {
  CreditCardIcon,
  CreditCardPosIcon,
  InternetIcon,
  Route02Icon,
  Tick02Icon,
  UserCircle02Icon,
  Wallet03Icon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon, IconSvgElement } from '@hugeicons/react'
import { useIsFetching, useIsMutating, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import clsx from 'clsx'
import { Loader2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import toast from 'react-hot-toast'

type Tab = 'ContactInfo' | 'ShippingAddress' | 'PaymentMethod'

const Information = () => {
  const t = useTranslations('CheckoutPage.information')
  const trpc = useTRPC()

  const { data: user } = useQuery(trpc.user.get.queryOptions())

  const [tabActive, setTabActive] = useState<Tab>('ShippingAddress')

  const handleScrollToEl = (id: string) => {
    const element = document.getElementById(id)
    setTimeout(() => {
      element?.scrollIntoView({ behavior: 'smooth' })
    }, 80)
  }

  if (!user) {
    return (
      <div className="flex h-96 items-center justify-center">
        <p className="text-lg font-semibold text-neutral-700 dark:text-neutral-300">{t('loading')}</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <div id="ContactInfo" className="scroll-mt-5 rounded-xl border">
        <TabHeader
          title={t('contact.tabTitle')}
          changeLabel={t('change')}
          icon={UserCircle02Icon}
          value={`${user?.name ?? ''} / ${user?.phone ?? ''}`}
          onClickChange={() => {
            setTabActive('ContactInfo')
            handleScrollToEl('ContactInfo')
          }}
        />
        <div className={clsx('border-t px-4 py-7 sm:px-6', tabActive !== 'ContactInfo' && 'invisible hidden')}>
          <ContactInfo
            onClose={() => {
              setTabActive('ShippingAddress')
              handleScrollToEl('ShippingAddress')
            }}
          />
        </div>
      </div>

      <div id="ShippingAddress" className="scroll-mt-5 rounded-xl border">
        <TabHeader
          title={t('shipping.tabTitle')}
          changeLabel={t('change')}
          icon={Route02Icon}
          value={user?.address || ''}
          onClickChange={() => {
            setTabActive('ShippingAddress')
            handleScrollToEl('ShippingAddress')
          }}
        />
        <div className={clsx('border-t px-4 py-7 sm:px-6', tabActive !== 'ShippingAddress' && 'invisible hidden')}>
          <ShippingAddress
            onClose={() => {
              setTabActive('PaymentMethod')
              handleScrollToEl('PaymentMethod')
            }}
          />
        </div>
      </div>

      <div id="PaymentMethod" className="scroll-mt-5 rounded-xl border">
        <TabHeader
          title={t('payment.tabTitle')}
          changeLabel={t('change')}
          icon={CreditCardPosIcon}
          value={t('payment.cod.label')}
          onClickChange={() => {
            setTabActive('PaymentMethod')
            handleScrollToEl('PaymentMethod')
          }}
        />
        <div className={clsx('border-t px-4 py-7 sm:px-6', tabActive !== 'PaymentMethod' && 'invisible hidden')}>
          <PaymentMethod
            onClose={() => {
              setTabActive('ShippingAddress')
              handleScrollToEl('ShippingAddress')
            }}
          />
        </div>
      </div>
    </div>
  )
}

const TabHeader = ({
  title,
  changeLabel,
  icon,
  value,
  onClickChange,
}: {
  title: string
  changeLabel: string
  icon: IconSvgElement
  value: string
  onClickChange: () => void
}) => {
  return (
    <div className="flex flex-col items-start gap-5 p-5 sm:flex-row sm:p-6">
      <HugeiconsIcon icon={icon} size={24} className="sm:mt-1.5" />
      <div className="sm:ps-3">
        <h3 className="flex items-center gap-3 text-neutral-700 dark:text-neutral-400">
          <span className="tracking-tight uppercase">{title}</span>
          <HugeiconsIcon icon={Tick02Icon} size={24} className="mb-1 text-primary-500" />
        </h3>
        <div className="mt-1 text-sm font-semibold">{value}</div>
      </div>
      <button
        className="rounded-lg bg-neutral-50 px-4 py-2 text-sm font-medium hover:bg-neutral-100 sm:ms-auto dark:bg-neutral-800 dark:hover:bg-neutral-700"
        onClick={onClickChange}
        type="button"
      >
        {changeLabel}
      </button>
    </div>
  )
}

const ContactInfo = ({ onClose }: { onClose: () => void }) => {
  const t = useTranslations('CheckoutPage.information')
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const { data: user } = useQuery(trpc.user.get.queryOptions())

  const updateUser = useMutation(
    trpc.user.update.mutationOptions({
      onSuccess: async () => {
        onClose()
        await queryClient.invalidateQueries(trpc.user.get.queryOptions())
      },
      onError: (e) => {
        toast.error(e.message)
      },
    })
  )

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)

    if (formData.get('phone') === user?.phone) {
      onClose()
      return
    }

    updateUser.mutate({
      phone: formData.get('phone') as string,
    })
  }

  return (
    <form onSubmit={onSubmit}>
      <Fieldset>
        <FieldGroup className="mt-0!">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-semibold">{t('contact.heading')}</h3>
          </div>
          <Field className="max-w-lg">
            <Label>{t('contact.phoneLabel')}</Label>
            <Input defaultValue={user?.phone || ''} type="tel" name="phone" />
          </Field>
          <Field className="max-w-lg">
            <Label>{t('contact.emailLabel')}</Label>
            <Input type="email" name="email" defaultValue={user?.email} disabled />
          </Field>
          <Field>
            <CheckboxField>
              <Checkbox name="newsletter" defaultChecked />
              <Label>{t('contact.newsletterLabel')}</Label>
            </CheckboxField>
          </Field>

          <div className="flex flex-wrap gap-2.5 pt-4">
            <ButtonPrimary type="submit" disabled={updateUser.isPending}>
              {t('contact.saveAndContinue')}
            </ButtonPrimary>
            <ButtonThird type="button" onClick={onClose}>
              {t('cancel')}
            </ButtonThird>
          </div>
        </FieldGroup>
      </Fieldset>
    </form>
  )
}

const ShippingAddress = ({ onClose }: { onClose: () => void }) => {
  const t = useTranslations('CheckoutPage.information')
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const { data: user } = useQuery(trpc.user.get.queryOptions())

  const updateUser = useMutation(
    trpc.user.update.mutationOptions({
      onSuccess: async () => {
        onClose()
        await queryClient.invalidateQueries(trpc.user.get.queryOptions())
      },
      onError: (e) => {
        toast.error(e.message)
      },
    })
  )

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)

    if (formData.get('address') === user?.address) {
      onClose()
      return
    }

    updateUser.mutate({
      address: formData.get('address') as string,
    })
  }

  return (
    <form onSubmit={onSubmit}>
      <Fieldset>
        <FieldGroup className="mt-0!">
          <div className="grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-4">
            <Field className="sm:col-span-2">
              <Label>{t('shipping.addressLabel')}</Label>
              <Input placeholder="" defaultValue={user?.address! || ''} type="text" name="address" />
            </Field>
          </div>

          <Field className="max-w-lg">
            <Legend>{t('shipping.addressTypeLegend')}</Legend>
            <RadioGroup
              className="mt-1.5 grid grid-cols-1 gap-2 space-y-0! sm:grid-cols-2 sm:gap-3"
              name="address-type"
              defaultValue="at-home"
              aria-label={t('shipping.addressTypeAriaLabel')}
            >
              <RadioField>
                <Label>
                  <span className="text-sm font-medium">
                    {t.rich('shipping.homeOption', {
                      hours: (chunks) => <span className="font-light">{chunks}</span>,
                    })}
                  </span>
                </Label>
                <Radio value="at-home" defaultChecked />
              </RadioField>

              <RadioField>
                <Label>
                  <span className="text-sm font-medium">
                    {t.rich('shipping.officeOption', {
                      hours: (chunks) => <span className="font-light">{chunks}</span>,
                      window: (chunks) => <span className="font-medium">{chunks}</span>,
                    })}
                  </span>
                </Label>
                <Radio value="at-office" />
              </RadioField>
            </RadioGroup>
          </Field>

          <div className="flex flex-wrap gap-2.5 pt-6">
            <ButtonPrimary type="submit" disabled={updateUser.isPending}>
              {t('shipping.nextToPayment')}
              {updateUser.isPending && (
                <span>
                  <Loader2 className="h-4 w-4 animate-spin" />
                </span>
              )}
            </ButtonPrimary>
            <ButtonThird type="button" onClick={onClose}>
              {t('cancel')}
            </ButtonThird>
          </div>
        </FieldGroup>
      </Fieldset>
    </form>
  )
}

const PaymentMethod = ({ onClose }: { onClose: () => void }) => {
  const t = useTranslations('CheckoutPage.information')
  const trpc = useTRPC()
  const [mothodActive, setMethodActive] = useState<'Credit-Card' | 'Internet-banking' | 'Wallet' | 'COD'>('COD')

  const isCartFetching = useIsFetching(trpc.cart.get.queryOptions()) > 0
  const isUpdatingQuantity = useIsMutating(trpc.cart.updateItemQuantity.mutationOptions()) > 0
  const isCartUpdating = isCartFetching || isUpdatingQuantity

  const renderCOD = () => {
    const active = mothodActive === 'COD'
    return (
      <div>
        <RadioGroup
          name="payment-method"
          aria-label={t('payment.ariaLabel')}
          onChange={(e) => setMethodActive(e as any)}
          value={mothodActive}
        >
          <RadioField className="sm:gap-x-6">
            <Radio className="pt-3" value="COD" defaultChecked={active} />
            <Label className="flex items-center gap-x-4 sm:gap-x-6">
              <div
                className={clsx(
                  'rounded-xl border-2 border-neutral-600 p-2.5 dark:border-neutral-300',
                  active ? 'opacity-100' : 'opacity-25'
                )}
              >
                <HugeiconsIcon icon={CreditCardIcon} size={24} />
              </div>
              <p className="font-medium sm:text-base">{t('payment.cod.label')}</p>
            </Label>
          </RadioField>
        </RadioGroup>

        <div className={clsx('py-6 sm:ps-10', active ? 'block' : 'hidden')}>
          <p className="leading-relaxed text-neutral-600 dark:text-neutral-400">{t('payment.cod.description')}</p>
        </div>
      </div>
    )
  }

  const renderDebitCredit = () => {
    const active = mothodActive === 'Credit-Card'
    return (
      <div>
        <RadioGroup
          name="payment-method"
          aria-label={t('payment.ariaLabel')}
          onChange={(e) => setMethodActive(e as any)}
          value={mothodActive}
        >
          <RadioField className="sm:gap-x-6">
            <Radio disabled className="pt-3" value="Credit-Card" defaultChecked={active} />
            <Label className="flex items-center gap-x-4 sm:gap-x-6">
              <div
                className={clsx(
                  'rounded-xl border-2 border-neutral-600 p-2.5 dark:border-neutral-300',
                  active ? 'opacity-100' : 'opacity-25'
                )}
              >
                <HugeiconsIcon icon={CreditCardIcon} size={24} />
              </div>
              <p className="font-medium sm:text-base">{t('payment.card.label')}</p>
            </Label>
          </RadioField>
        </RadioGroup>

        <div className={clsx('space-y-5 py-6 sm:ps-10', active ? 'block' : 'hidden')}>
          <Field className="max-w-lg">
            <Label>{t('payment.card.cardNumberLabel')}</Label>
            <Input autoComplete="off" name="card-number" />
          </Field>
          <Field className="max-w-lg">
            <Label>{t('payment.card.nameOnCardLabel')}</Label>
            <Input autoComplete="off" name="name-on-card" />
          </Field>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Field className="flex-2/3">
              <Label>{t('payment.card.expirationLabel')}</Label>
              <Input autoComplete="off" placeholder={t('payment.card.expirationPlaceholder')} name="expiration-date" />
            </Field>
            <Field className="flex-1/3">
              <Label>{t('payment.card.cvcLabel')}</Label>
              <Input autoComplete="off" placeholder={t('payment.card.cvcPlaceholder')} name="cvc" />
            </Field>
          </div>
        </div>
      </div>
    )
  }

  const renderInterNetBanking = () => {
    const active = mothodActive === 'Internet-banking'
    return (
      <div>
        <RadioGroup
          name="payment-method"
          aria-label={t('payment.ariaLabel')}
          onChange={(e) => setMethodActive(e as any)}
          value={mothodActive}
        >
          <RadioField className="sm:gap-x-6">
            <Radio className="pt-3" value="Internet-banking" defaultChecked={active} />
            <Label className="flex items-center gap-x-4 sm:gap-x-6">
              <div
                className={clsx(
                  'rounded-xl border-2 border-neutral-600 p-2.5 dark:border-neutral-300',
                  active ? 'opacity-100' : 'opacity-25'
                )}
              >
                <HugeiconsIcon icon={InternetIcon} size={24} />
              </div>
              <p className="font-medium sm:text-base">{t('payment.bank.label')}</p>
            </Label>
          </RadioField>
        </RadioGroup>

        <div className={clsx('py-6 sm:ps-10', active ? 'block' : 'hidden')}>
          <Subheading>{t('payment.bank.transferNote')}</Subheading>
          <DescriptionList className="mt-3.5">
            <DescriptionTerm>{t('payment.bank.customer')}</DescriptionTerm>
            <DescriptionDetails>BooliiTheme</DescriptionDetails>

            <DescriptionTerm>{t('payment.bank.bankName')}</DescriptionTerm>
            <DescriptionDetails>Example Bank Name</DescriptionDetails>

            <DescriptionTerm>{t('payment.bank.accountNumber')}</DescriptionTerm>
            <DescriptionDetails>555 888 777</DescriptionDetails>

            <DescriptionTerm>{t('payment.bank.sortCode')}</DescriptionTerm>
            <DescriptionDetails>999</DescriptionDetails>

            <DescriptionTerm>{t('payment.bank.iban')}</DescriptionTerm>
            <DescriptionDetails>IBAN</DescriptionDetails>

            <DescriptionTerm>{t('payment.bank.bic')}</DescriptionTerm>
            <DescriptionDetails>BIC/Swift</DescriptionDetails>
          </DescriptionList>
        </div>
      </div>
    )
  }

  const renderWallet = () => {
    const active = mothodActive === 'Wallet'
    return (
      <div>
        <RadioGroup
          name="payment-method"
          aria-label={t('payment.ariaLabel')}
          value={mothodActive}
          onChange={(e) => setMethodActive(e as any)}
        >
          <RadioField className="sm:gap-x-6">
            <Radio disabled className="pt-3" value="Wallet" defaultChecked={active} />
            <Label className="flex items-center gap-x-4 sm:gap-x-6">
              <div
                className={clsx(
                  'rounded-xl border-2 border-neutral-600 p-2.5 dark:border-neutral-300',
                  active ? 'opacity-100' : 'opacity-25'
                )}
              >
                <HugeiconsIcon icon={Wallet03Icon} size={24} />
              </div>
              <p className="font-medium sm:text-base">{t('payment.wallet.label')}</p>
            </Label>
          </RadioField>
        </RadioGroup>

        <div className={clsx('py-6 sm:ps-10', active ? 'block' : 'hidden')}>
          <p className="leading-relaxed text-neutral-600 dark:text-neutral-400"></p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={() => {}}>
      <Fieldset>
        <FieldGroup className="mt-0!">
          {renderCOD()}
          {/* {renderDebitCredit()} */}
          {/* {renderInterNetBanking()} */}
          {/* {renderWallet()} */}

          {/* <div className="flex flex-wrap gap-2.5 pt-4">
            <ButtonPrimary className="min-w-56" type="button" disabled={isCartUpdating}>
              {t('payment.confirmOrder')} {isCartUpdating ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            </ButtonPrimary>
            <ButtonThird type="button" onClick={onClose}>
              {t('payment.backToShipping')}
            </ButtonThird>
          </div> */}
        </FieldGroup>
      </Fieldset>
    </form>
  )
}

export default Information
