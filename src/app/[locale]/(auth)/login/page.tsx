import { auth } from '@/lib/auth'
import { SignInView } from '@/modules/auth/ui/views/sign-in-views'
import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Auth.login.meta')

  return {
    title: t('title'),
    description: t('description'),
  }
}

const PageLogin = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!!session) {
    redirect('/')
  }
  return <SignInView />
}

export default PageLogin
