import { AccountView } from '@/modules/account/ui/views/account-view'
import { getQueryClient, trpc } from '@/trpc/server'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata() {
  const t = await getTranslations('AccountPage.meta')

  return {
    title: t('title'),
    description: t('description'),
  }
}

const Page = async () => {
  const queryClient = getQueryClient()

  const sessionProvider = await queryClient.fetchQuery(trpc.account.getSessionProvider.queryOptions())

  const isOauth = sessionProvider?.provider !== 'credential'

  const user = await queryClient.fetchQuery(trpc.user.get.queryOptions())

  return <AccountView isOauth={isOauth} user={user} />
}

export default Page
