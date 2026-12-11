import { auth } from '@/lib/auth'
import { SignUpView } from '@/modules/auth/ui/views/sign-up-views'
import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Auth.signUp.meta')

  return {
    title: t('title'),
    description: t('description'),
  }
}

const PageSignUp = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!!session) {
    redirect('/')
  }
  return <SignUpView />
}

export default PageSignUp
