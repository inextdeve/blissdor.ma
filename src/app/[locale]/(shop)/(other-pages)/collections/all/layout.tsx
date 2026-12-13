import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import React from 'react'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('AllCollectionsPage.meta')

  return {
    title: t('title'),
    description: t('description'),
  }
}

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const t = await getTranslations('AllCollectionsPage')

  return (
    <div className="container flex flex-col gap-y-20 py-20 sm:gap-y-20 lg:gap-y-28 lg:py-28">
      <div>
        {/* HEADING */}
        <div className="max-w-3xl text-start">
          <h1 className="mt-2 block text-4xl font-semibold tracking-tight sm:text-[2.5rem]">{t('heading')}</h1>
          <p className="mt-6 block text-base text-neutral-500 dark:text-neutral-400">{t('description')}</p>
        </div>

        {/* content */}
        <div className="mt-16 lg:mt-24">{children}</div>
      </div>
    </div>
  )
}

export default Layout
