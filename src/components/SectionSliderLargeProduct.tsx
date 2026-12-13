'use client'

import Heading from '@/components/Heading/Heading'
import { useCarouselArrowButtons } from '@/hooks/use-carousel-arrow-buttons'
import { ProductNewGetMany } from '@/modules/products/types'
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import type { EmblaOptionsType } from 'embla-carousel'
import useEmblaCarousel from 'embla-carousel-react'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { FC } from 'react'
import ProductCardLarge from './ProductCardLarge'

export interface SectionSliderLargeProductProps {
  className?: string
  itemClassName?: string
  products: ProductNewGetMany
  heading?: string
  headingDim?: string
  emblaOptions?: EmblaOptionsType
}

const SectionSliderLargeProduct: FC<SectionSliderLargeProductProps> = ({
  className = '',
  products,
  heading,
  headingDim = '',
  emblaOptions = {
    slidesToScroll: 'auto',
  },
}) => {
  const t = useTranslations('SectionSliderLargeProduct')
  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions)
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } = useCarouselArrowButtons(emblaApi)

  return (
    <div className={`nc-SectionSliderLargeProduct ${className}`}>
      <Heading
        isCenter={false}
        hasNextPrev
        headingDim={headingDim}
        prevBtnDisabled={prevBtnDisabled}
        nextBtnDisabled={nextBtnDisabled}
        onClickPrev={onPrevButtonClick}
        onClickNext={onNextButtonClick}
      >
        {heading ?? t('defaultHeading')}
      </Heading>

      <div className={'embla'} ref={emblaRef}>
        <div className="-ms-5 embla__container sm:-ms-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="embla__slide basis-full ps-5 sm:basis-2/3 sm:ps-8 lg:basis-1/2 xl:basis-2/5 2xl:basis-1/3"
            >
              <ProductCardLarge product={product} />
            </div>
          ))}

          <Link
            href={'/collections/all'}
            className="group relative block embla__slide basis-full ps-5 sm:basis-2/3 sm:ps-8 lg:basis-1/2 xl:basis-2/5 2xl:basis-1/3"
          >
            <div className="relative h-[410px] overflow-hidden rounded-2xl">
              <div className="h-[410px] bg-black/5 dark:bg-neutral-800"></div>
              <div className="absolute inset-x-10 inset-y-6 flex flex-col items-center justify-center">
                <div className="relative flex items-center justify-center">
                  <span className="text-xl font-semibold">{t('moreItems')}</span>
                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    size={24}
                    color="currentColor"
                    className="absolute start-full ms-2 group-hover:scale-110 rtl:-scale-x-100"
                    strokeWidth={1.5}
                  />
                </div>
                <span className="mt-1 text-sm">{t('showMeMore')}</span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default SectionSliderLargeProduct
