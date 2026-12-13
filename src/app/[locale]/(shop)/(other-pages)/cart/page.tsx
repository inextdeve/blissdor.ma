import CartView from '@/modules/cart/ui/views/cart-view'
import Breadcrumb from '@/shared/Breadcrumb'
import { getQueryClient, trpc } from '@/trpc/server'
import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { Suspense } from 'react'
import { ErrorBoundary } from 'react-error-boundary'

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const t = await getTranslations('CartPage.meta')

  return {
    title: t('title'),
    description: t('description'),
  }
}

export const dynamic = 'force-dynamic'

const CartPage = async () => {
  const queryClient = getQueryClient()
  const t = await getTranslations('CartPage')
  void queryClient.prefetchQuery(trpc.cart.get.queryOptions({}))

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="nc-CartPage">
        <main className="container py-16 lg:pt-20 lg:pb-28">
          <div className="mb-12 sm:mb-16">
            <h2 className="block text-2xl font-semibold sm:text-3xl lg:text-4xl">{t('title')}</h2>
            <Breadcrumb
              breadcrumbs={[{ id: 1, name: 'Home', href: '/' }]}
              currentPage={'Shopping Cart'}
              className="mt-5"
            />
          </div>

          <hr className="my-10 border-neutral-200 xl:my-12 dark:border-neutral-700" />

          <Suspense fallback={<div>{t('loading')}</div>}>
            <ErrorBoundary fallback={<div>{t('failed')}</div>}>
              <CartView />
            </ErrorBoundary>
          </Suspense>
        </main>
      </div>
    </HydrationBoundary>
  )
}
export default CartPage
