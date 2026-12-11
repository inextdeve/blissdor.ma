'use client'

import { authClient } from '@/lib/auth-client'
import ButtonPrimary from '@/shared/Button/ButtonPrimary'
import { Field, FieldGroup, Fieldset, Label } from '@/shared/fieldset'
import { Input } from '@/shared/input'
import { Loader } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'react-hot-toast'

const ResetPasswordView = ({ token }: { token: string }) => {
  const [pending, setIsPending] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsPending(true)

    const formData = new FormData(event.currentTarget)
    const newPassword = formData.get('password') as string
    const confirmPassword = formData.get('confirmPassword') as string

    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match')
      setIsPending(false)
      return
    }

    if (!token) {
      toast.error('Invalid or expired reset link')
      setIsPending(false)
      return
    }

    try {
      const { error } = await authClient.resetPassword({
        newPassword,
        token,
      })

      if (error) {
        toast.error(error.message || 'Could not reset password')
        return
      }

      toast.success('Password reset successfully')
      window.location.href = '/login'
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setIsPending(false)
    }
  }

  return (
    <div className="container mb-24 lg:mb-32">
      <header className="mx-auto mb-14 max-w-2xl text-center sm:mb-16 lg:mb-20">
        <h1 className="mt-20 text-3xl font-semibold text-neutral-900 md:text-5xl dark:text-neutral-100">
          Reset password
        </h1>
        <span className="mt-4 block text-sm text-neutral-700 sm:text-base dark:text-neutral-200">
          Enter your new password below
        </span>
      </header>

      <div className="mx-auto max-w-md">
        <form onSubmit={handleSubmit}>
          <Fieldset>
            <FieldGroup>
              <Field>
                <Label>New password</Label>
                <Input type="password" name="password" placeholder="Enter your new password" required />
              </Field>

              <Field>
                <Label>Confirm password</Label>
                <Input type="password" name="confirmPassword" placeholder="Confirm your new password" required />
              </Field>

              <ButtonPrimary className="w-full" type="submit" disabled={pending || !token}>
                {pending ? (
                  <>
                    <Loader className="size-4 animate-spin" />
                    Resetting...
                  </>
                ) : (
                  'Reset password'
                )}
              </ButtonPrimary>
            </FieldGroup>
          </Fieldset>
        </form>
      </div>
    </div>
  )
}

export default ResetPasswordView
