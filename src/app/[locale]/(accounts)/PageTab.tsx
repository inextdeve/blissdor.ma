'use client'

import { Link } from '@/components/Link'
import { useTRPC } from '@/trpc/client'
import { useQuery } from '@tanstack/react-query'
import { useLocale, useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'

const pages = [
  {
    key: 'settings',
    link: '/account',
  },
  {
    key: 'wishlists',
    link: '/account-wishlists',
  },
  {
    key: 'ordersHistory',
    link: '/orders',
  },
  {
    key: 'changePassword',
    link: '/account-password',
  },
] as const

const PageTab = () => {
  const t = useTranslations('AccountPage.AccountTabs')
  const locale = useLocale()
  const pathname = usePathname()

  const trpc = useTRPC()
  const { data: sessionProvider } = useQuery(trpc.account.getSessionProvider.queryOptions())

  const isOauth = sessionProvider?.provider !== 'credential'

  // Strip the active locale prefix (e.g., /fr/account -> /account) so active tab matching works reliably
  const normalizedPathname = pathname.startsWith(`/${locale}`) ? pathname.slice(`/${locale}`.length) || '/' : pathname

  return (
    <div>
      <div className="hidden-scrollbar flex gap-x-8 overflow-x-auto md:gap-x-14">
        {pages.map((item) => {
          if (item.link === '/account-password' && isOauth) return null

          let isActive = normalizedPathname === item.link
          if (item.link === '/orders' && normalizedPathname.includes('/orders/')) {
            isActive = true
          }

          return (
            <Link
              key={item.link}
              href={item.link}
              className={`block shrink-0 border-b-2 py-5 text-sm sm:text-base md:py-8 ${
                isActive
                  ? 'border-primary-500 font-medium text-neutral-950 dark:text-neutral-100'
                  : 'border-transparent text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100'
              }`}
            >
              {t(item.key)}
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default PageTab
