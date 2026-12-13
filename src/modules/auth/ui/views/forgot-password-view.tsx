'use client'

import { authClient } from '@/lib/auth-client'
import ButtonPrimary from '@/shared/Button/ButtonPrimary'
import { Field, FieldGroup, Fieldset, Label } from '@/shared/fieldset'
import { Input } from '@/shared/input'
import { Loader } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import Link from 'next/link'
import { useState } from 'react'
import toast from 'react-hot-toast'

const ForgotPasswordView = () => {
  const t = useTranslations('Auth.forgotPassword')
  const locale = useLocale()
  const [pending, setIsPending] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.currentTarget
    setIsPending(true)

    const formData = new FormData(form)
    const email = formData.get('email') as string

    try {
      const { error } = await authClient.requestPasswordReset({
        email: email.trim(),
        redirectTo: `${window.location.origin}/${locale}/reset-password`,
      })

      if (error) {
        toast.error(error.message || t('toast.errorDefault'))
        return
      }

      toast.success(t('toast.success'), {
        duration: 5000,
      })

      form.reset()
    } catch {
      toast.error(t('toast.unexpectedError'))
    } finally {
      setIsPending(false)
    }
  }

  return (
    <div className="container mb-24 lg:mb-32">
      <header className="mx-auto mb-14 max-w-2xl text-center sm:mb-16 lg:mb-20">
        <h1 className="mt-20 flex items-center justify-center text-3xl leading-[1.15] font-semibold text-neutral-900 md:text-5xl md:leading-[1.15] dark:text-neutral-100">
          {t('title')}
        </h1>

        <span className="mt-4 block text-sm text-neutral-700 sm:text-base dark:text-neutral-200">{t('subtitle')}</span>
      </header>

      <div className="mx-auto max-w-md space-y-6">
        <form onSubmit={handleSubmit}>
          <Fieldset>
            <FieldGroup>
              <Field>
                <Label>{t('emailLabel')}</Label>
                <Input type="email" name="email" placeholder={t('emailPlaceholder')} autoComplete="email" required />
              </Field>

              <ButtonPrimary className="w-full" type="submit" disabled={pending}>
                {pending ? (
                  <>
                    <span>{t('submittingButton')}</span>
                    <Loader className="ms-2 size-4 animate-spin" />
                  </>
                ) : (
                  t('submitButton')
                )}
              </ButtonPrimary>
            </FieldGroup>
          </Fieldset>
        </form>

        <span className="block text-center text-sm text-neutral-700 dark:text-neutral-300">
          {t.rich('footer', {
            signIn: (chunks) => (
              <Link href="/login" className="text-primary-600 underline">
                {chunks}
              </Link>
            ),
            signUp: (chunks) => (
              <Link href="/signup" className="text-primary-600 underline">
                {chunks}
              </Link>
            ),
          })}
        </span>
      </div>
    </div>
  )
}

export default ForgotPasswordView
