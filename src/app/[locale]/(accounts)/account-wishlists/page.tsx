import ProductCard from '@/components/ProductCard'
import { getQueryClient, trpc } from '@/trpc/server'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata() {
  const t = await getTranslations('AccountWishlistsPage.meta')

  return {
    title: t('title'),
    description: t('description'),
  }
}

const Page = async () => {
  const t = await getTranslations('AccountWishlistsPage')
  const queryClient = getQueryClient()
  const wishlistProducts = await queryClient.fetchQuery(trpc.wishlist.getMany.queryOptions())

  return (
    <div className="flex flex-col gap-y-10 sm:gap-y-12">
      <div>
        <h1 className="text-2xl font-semibold">{t('heading')}</h1>
        <p className="mt-4 text-neutral-500 dark:text-neutral-400">{t('subtitle')}</p>
      </div>

      {wishlistProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 md:gap-x-8 lg:grid-cols-3">
          {wishlistProducts.map((product) => (
            <ProductCard key={product.id} data={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-neutral-200 py-16 text-center dark:border-neutral-700">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">{t('empty.title')}</h2>
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">{t('empty.description')}</p>
        </div>
      )}
    </div>
  )
}

export default Page
