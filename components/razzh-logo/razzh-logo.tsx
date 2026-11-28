'use client'

import Image from 'next/image'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/util/merge'

export interface RazzhLogoProps {
  size?: number
  className?: string
}

export default function RazzhLogo({ size = 40, className }: RazzhLogoProps) {
  const { theme } = useTheme()

  return (
    <Image
      src={theme === 'dark' ? '/razzh.svg' : '/razzh-dark.svg'}
      alt="Razzh"
      width={size}
      height={size}
      className={cn('shrink-0 object-contain', className)}
    />
  )
}
