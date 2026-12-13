'use client'

import backgroundLineSvg from '@/images/Moon.svg'
import heroImage1 from '@/images/h1-slide-01.png'
import heroImage2 from '@/images/h1-slide-02.png'
import ButtonPrimary from '@/shared/Button/ButtonPrimary'
import { Search01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { FC, useEffect, useState } from 'react'
import { useSwipeable } from 'react-swipeable'
import { useInterval } from 'react-use'

const HERO_SLIDES = [
  {
    key: 'slide1',
    imageUrl: heroImage1.src,
    btnHref: '/collections/all',
  },
  {
    key: 'slide2',
    imageUrl: heroImage2.src,
    btnHref: '/collections/all',
  },
] as const

interface Props {
  className?: string
}

let TIME_OUT: NodeJS.Timeout | null = null
const SectionHero2: FC<Props> = ({ className = '' }) => {
  const t = useTranslations('HeroSlider.slides')

  const [isSlided, setIsSlided] = useState(false)
  const [indexActive, setIndexActive] = useState(0)
  const [isRunning, toggleIsRunning] = useState(true)

  const handlers = useSwipeable({
    onSwipedLeft: () => {
      handleClickNext()
    },
    onSwipedRight: () => {
      handleClickPrev()
    },
    trackMouse: true,
  })

  useEffect(() => {
    if (isSlided || !indexActive) {
      return
    }
    setIsSlided(true)
  }, [indexActive, isSlided])

  useInterval(
    () => {
      handleAutoNext()
    },
    isRunning ? 10000 : 999999
  )

  const handleAutoNext = () => {
    setIndexActive((state) => {
      if (state >= HERO_SLIDES.length - 1) {
        return 0
      }
      return state + 1
    })
  }

  const handleClickNext = () => {
    setIndexActive((state) => {
      if (state >= HERO_SLIDES.length - 1) {
        return 0
      }
      return state + 1
    })
    handleAfterClick()
  }

  const handleClickPrev = () => {
    setIndexActive((state) => {
      if (state === 0) {
        return HERO_SLIDES.length - 1
      }
      return state - 1
    })
    handleAfterClick()
  }

  const handleAfterClick = () => {
    toggleIsRunning(false)
    if (TIME_OUT) {
      clearTimeout(TIME_OUT)
    }
    TIME_OUT = setTimeout(() => {
      toggleIsRunning(true)
    }, 1000)
  }

  const renderItem = (index: number) => {
    const isActive = indexActive === index
    const slide = HERO_SLIDES[index]

    return (
      <div
        className={clsx(
          'fade--animation relative flex flex-col gap-10 overflow-hidden py-14 pl-container sm:py-20 lg:flex-row lg:items-center',
          isActive ? 'flex' : 'hidden'
        )}
        key={slide.key}
      >
        {/* BG */}
        <div className="absolute inset-0 -z-10 bg-[#5d886c]">
          <Image
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="absolute h-full w-full object-contain"
            src={backgroundLineSvg}
            alt="hero background"
          />
        </div>

        {/* DOTS */}
        <div className="absolute start-1/2 bottom-4 flex -translate-x-1/2 justify-center rtl:translate-x-1/2">
          {HERO_SLIDES.map((s, idx) => {
            const isDotActive = indexActive === idx
            return (
              <div
                key={s.key}
                onClick={() => {
                  setIndexActive(idx)
                  handleAfterClick()
                }}
                className="relative cursor-pointer px-1 py-1.5"
              >
                <div className="relative h-1 w-20 rounded-md bg-white shadow-xs">
                  {isDotActive && <div className={`absolute inset-0 rounded-md bg-[#ef5958] fade--animation__dot`} />}
                </div>
              </div>
            )
          })}
        </div>

        <div className="relative flex max-w-5xl flex-1/2 flex-col items-start fade--animation__left">
          <span className="block text-base font-medium tracking-wider text-white uppercase fade--animation__subheading md:text-xl">
            {t(`${slide.key}.subHeading`)}
          </span>
          <h2 className="mt-5 text-4xl font-semibold text-white fade--animation__heading sm:mt-6 md:text-5xl xl:text-6xl xl:leading-[1.2] 2xl:text-7xl">
            {t.rich(`${slide.key}.heading`, {
              br: () => <br />,
            })}
          </h2>

          <ButtonPrimary color="white" className="mt-10 bg-white fade--animation__button sm:mt-20" href={slide.btnHref}>
            <span className="me-2">{t(`${slide.key}.btnText`)}</span>
            <HugeiconsIcon icon={Search01Icon} size={20} />
          </ButtonPrimary>
        </div>

        <div className="relative -z-10 flex-1/2 lg:pr-10">
          <Image
            sizes="(max-width: 768px) 100vw, 60vw"
            className="h-auto w-full max-w-[40rem] object-contain fade--animation__image select-none"
            src={slide.imageUrl}
            alt={t(`${slide.key}.subHeading`)}
            width={790}
            height={790}
            priority
          />
        </div>
      </div>
    )
  }

  return (
    <div className={clsx('relative z-[1]', className)} {...handlers}>
      {HERO_SLIDES.map((_, index) => renderItem(index))}

      <button
        type="button"
        aria-label="Next slide"
        className="absolute inset-y-px end-0 z-10 hidden cursor-pointer items-center justify-center px-10 text-neutral-700 lg:flex"
        onClick={handleClickNext}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={0.6}
          stroke="currentColor"
          className="h-12 w-12 text-white"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Previous slide"
        className="absolute inset-y-px start-0 z-10 hidden cursor-pointer items-center justify-center px-10 text-neutral-700 lg:flex"
        onClick={handleClickPrev}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={0.6}
          stroke="currentColor"
          className="h-12 w-12 text-white"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
      </button>
    </div>
  )
}

export default SectionHero2
