import facebook from '@/images/socials/facebook.svg'
import instagram from '@/images/socials/instagram.svg'
import whatsapp from '@/images/socials/whatsapp.svg'
import clsx from 'clsx'
import { getTranslations } from 'next-intl/server'
import Image from 'next/image'
import { FC } from 'react'
import { Link } from '../link'

interface SocialsList1Props {
  className?: string
}

const socials = [
  { key: 'facebook', icon: facebook, href: 'https://web.facebook.com/profile.php?id=61583959302268' },
  { key: 'instagram', icon: instagram, href: 'https://www.instagram.com/blissdor.ma/' },
  { key: 'whatsapp', icon: whatsapp, href: 'https://api.whatsapp.com/send?phone=212720277895' },
] as const

const SocialsList1: FC<SocialsList1Props> = async ({ className }) => {
  const t = await getTranslations('Socials')

  return (
    <div className={clsx('flex flex-col gap-y-3', className)}>
      {socials.map((item) => {
        const label = t(item.key)

        return (
          <Link
            key={item.key}
            target="_blank"
            rel="noopener noreferrer"
            href={item.href}
            aria-label={t('followOn', { platform: label })}
            className="flex cursor-pointer items-center gap-x-2 text-neutral-700 hover:text-black dark:text-neutral-300 dark:hover:text-white"
          >
            <Image sizes="40px" className="h-auto w-5 shrink-0" width={40} height={40} src={item.icon} alt="" />
            <span className="text-sm/6">{label}</span>
          </Link>
        )
      })}
    </div>
  )
}

export default SocialsList1
