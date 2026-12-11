'use client'

import { authClient } from '@/lib/auth-client'
import ButtonPrimary from '@/shared/Button/ButtonPrimary'
import { Field, FieldGroup, Fieldset, Label } from '@/shared/fieldset'
import { Input } from '@/shared/input'
import { Loader } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import toast from 'react-hot-toast'

const ForgotPasswordView = () => {
  const [pending, setIsPending] = useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.currentTarget // Save before await

    setIsPending(true)

    const formData = new FormData(form)
    const email = formData.get('email') as string

    try {
      const { error } = await authClient.requestPasswordReset({
        email: email.trim(),
        redirectTo: `${window.location.origin}/reset-password`,
      })

      if (error) {
        toast.error(error.message || 'Something went wrong.')
        return
      }

      toast.success('If an account exists with this email, you will receive a password reset link.', {
        duration: 5000,
      })

      form.reset() // Use the saved reference
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setIsPending(false)
    }
  }

  return (
    <div className="container mb-24 lg:mb-32">
      <header className="mx-auto mb-14 max-w-2xl text-center sm:mb-16 lg:mb-20">
        <h1 className="mt-20 flex items-center justify-center text-3xl leading-[1.15] font-semibold text-neutral-900 md:text-5xl md:leading-[1.15] dark:text-neutral-100">
          Forgot password
        </h1>

        <span className="mt-4 block text-sm text-neutral-700 sm:text-base dark:text-neutral-200">
          Enter your email address to reset your password
        </span>
      </header>

      <div className="mx-auto max-w-md space-y-6">
        <form onSubmit={handleSubmit}>
          <Fieldset>
            <FieldGroup>
              <Field>
                <Label>Email address</Label>
                <Input type="email" name="email" placeholder="example@example.com" autoComplete="email" required />
              </Field>

              <ButtonPrimary className="w-full" type="submit" disabled={pending}>
                {pending ? (
                  <>
                    Sending
                    <Loader className="size-4 animate-spin" />
                  </>
                ) : (
                  'Continue'
                )}
              </ButtonPrimary>
            </FieldGroup>
          </Fieldset>
        </form>

        <span className="block text-center text-sm text-neutral-700 dark:text-neutral-300">
          Go back for{' '}
          <Link href="/login" className="text-primary-600 underline">
            Sign in
          </Link>
          <span className="mx-1.5 text-neutral-300 dark:text-neutral-700">/</span>
          <Link href="/signup" className="text-primary-600 underline">
            Sign up
          </Link>
        </span>
      </div>
    </div>
  )
}

export default ForgotPasswordView
