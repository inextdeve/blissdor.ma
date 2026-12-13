import ResetPasswordView from '@/modules/auth/ui/views/reset-password-view'
import { redirect } from 'next/navigation'

type PageProps = {
  searchParams: Promise<{
    token?: string
    error?: string
  }>
}

const PageResetPassword = async ({ searchParams }: PageProps) => {
  const { token, error } = await searchParams

  if (!token || error) {
    redirect('/login?error=invalid-reset-link')
  }

  return <ResetPasswordView token={token} />
}

export default PageResetPassword
