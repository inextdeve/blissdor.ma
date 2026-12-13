import { Divider } from '@/components/Divider'
import SectionClientSay from '@/components/SectionClientSay'
import SectionSliderLargeProduct from '@/components/SectionSliderLargeProduct'
import SectionSliderProductCard from '@/components/SectionSliderProductCard'
import { getQueryClient, trpc } from '@/trpc/server'
import { getTranslations } from 'next-intl/server'

const HomeView = async () => {
  const t = await getTranslations('Home.sections')

  const queryClient = getQueryClient()

  const newProducts = await queryClient.fetchQuery(trpc.products.newGetMany.queryOptions({ page: 1, pageSize: 10 }))

  return (
    <div className="relative container my-24 flex flex-col gap-y-24 lg:my-32 lg:gap-y-32">
      {newProducts?.items && (
        <SectionSliderProductCard
          heading={t('newArrivals.heading')}
          subHeading={t('newArrivals.headingDim')}
          data={newProducts.items}
        />
      )}
      {newProducts?.items && (
        <SectionSliderProductCard
          data={[...newProducts.items].slice(4)}
          heading={t('ourBestsellers.heading')}
          subHeading={t('ourBestsellers.headingDim')}
        />
      )}
      <Divider />
      <SectionClientSay heading={t('testimonials.heading')} subHeading={t('testimonials.headingDim')} />
      {newProducts?.items && (
        <SectionSliderLargeProduct
          heading={t('featuredThisWeek.heading')}
          headingDim={t('featuredThisWeek.headingDim')}
          products={[...newProducts.items].reverse()}
        />
      )}
    </div>
  )
}

export default HomeView
