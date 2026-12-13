import SectionCollectionSlider from '@/components/SectionCollectionSlider'
import SectionHero2 from '@/components/SectionHero/SectionHero2'
import SectionHowItWork from '@/components/SectionHowItWork/SectionHowItWork'
import HomeView from '@/modules/home/ui/views/home-view'
import { getQueryClient, trpc } from '@/trpc/server'
import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const t = await getTranslations('Home.meta')

  return {
    title: t('title'),
    description: t('description'),
  }
}

async function PageHome() {
  const queryClient = getQueryClient()
  const { items: featuredCollections } = await queryClient.fetchQuery(
    trpc.collections.getMany.queryOptions({ featured: true })
  )
  const t = await getTranslations('Home.sections')

  return (
    <div className="nc-PageHome relative overflow-hidden">
      <SectionHero2 />
      <SectionCollectionSlider
        className="mt-24 lg:mt-32"
        collections={featuredCollections}
        heading={t('collections.heading')}
        headingDim={t('collections.headingDim')}
      />
      <HomeView />
      <div className="pb-16">
        <SectionHowItWork />
      </div>
    </div>
  )
}

export default PageHome
