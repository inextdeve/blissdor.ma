'use client'

import { authClient } from '@/lib/auth-client'
import ButtonPrimary from '@/shared/Button/ButtonPrimary'
import { Field, FieldGroup, Fieldset, Label } from '@/shared/fieldset'
import { Input } from '@/shared/input'
import { Loader } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Form from 'next/form'
import { useState, useTransition } from 'react'
import toast from 'react-hot-toast'

const ChangePasswordView = () => {
  const t = useTranslations('ChangePasswordPage')

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isPending, startTransition] = useTransition()

  const handleSubmit = async (formData: FormData) => {
    setError('')
    setSuccess('')

    const currentPassword = formData.get('currentPassword')
    const newPassword = formData.get('newPassword')
    const confirmPassword = formData.get('confirmPassword')

    if (typeof currentPassword !== 'string' || typeof newPassword !== 'string' || typeof confirmPassword !== 'string') {
      setError(t('validation.fillAllFields'))
      return
    }

    if (newPassword !== confirmPassword) {
      setError(t('validation.passwordMismatch'))
      return
    }

    if (newPassword.length < 8) {
      setError(t('validation.passwordMinLength'))
      return
    }

    if (currentPassword === newPassword) {
      setError(t('validation.samePassword'))
      return
    }

    startTransition(async () => {
      try {
        const { error: changeError } = await authClient.changePassword({
          currentPassword,
          newPassword,
          revokeOtherSessions: true,
        })

        if (changeError) {
          toast.error(changeError.message || t('toast.updateFailed'))
          return
        }

        const successMsg = t('toast.updateSuccess')
        setSuccess(successMsg)
        toast.success(successMsg)
      } catch {
        toast.error(t('toast.unexpectedError'))
      }
    })
  }

  return (
    <div className="flex flex-col gap-y-10 sm:gap-y-12">
      {/* HEADING */}
      <div>
        <h1 className="text-2xl font-semibold">{t('heading')}</h1>
        <p className="mt-4 text-neutral-500 dark:text-neutral-400">{t('subtitle')}</p>
      </div>

      <Form action={handleSubmit}>
        <Fieldset>
          <FieldGroup className="max-w-xl">
            <Field>
              <Label>{t('fields.currentPassword')}</Label>
              <Input type="password" name="currentPassword" autoComplete="current-password" required />
            </Field>

            <Field>
              <Label>{t('fields.newPassword')}</Label>
              <Input type="password" name="newPassword" autoComplete="new-password" minLength={8} required />
            </Field>

            <Field>
              <Label>{t('fields.confirmPassword')}</Label>
              <Input type="password" name="confirmPassword" autoComplete="new-password" minLength={8} required />
            </Field>

            {error && (
              <p className="text-sm text-red-500" role="alert">
                {error}
              </p>
            )}

            {success && (
              <p className="text-sm text-green-600" role="status">
                {success}
              </p>
            )}

            <div className="pt-2">
              <ButtonPrimary className="cursor-pointer" type="submit" disabled={isPending}>
                {isPending ? (
                  <>
                    <span>{t('submit.updating')}</span>
                    <Loader className="ms-2 size-4 animate-spin" />
                  </>
                ) : (
                  t('submit.default')
                )}
              </ButtonPrimary>
            </div>
          </FieldGroup>
        </Fieldset>
      </Form>
    </div>
  )
}

export default ChangePasswordView
