import ForgotPasswordView from '@/modules/auth/ui/views/forgot-password-view'
import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const t = await getTranslations('Auth.forgotPassword.meta')

  return {
    title: t('title'),
    description: t('description'),
  }
}

const PageForgotPass = () => {
  return <ForgotPasswordView />
}

export default PageForgotPass
