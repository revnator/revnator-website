import type { BannerBlock as BannerBlockProps } from 'src/payload-types'

import React from 'react'

import RichText from '@/components/RichText'
import { Icon } from '@/components/site/Icon'
import type { IconName } from '@/design-system/icons'

type Props = {
  className?: string
} & BannerBlockProps

// The design system alert (`rv-alert`): a full 1px status border and tint,
// never a coloured side stripe.
const STYLE: Record<NonNullable<BannerBlockProps['style']>, { cls: string; icon: IconName }> = {
  info: { cls: 'rv-alert', icon: 'ai-insight' },
  success: { cls: 'rv-alert rv-alert--success', icon: 'check' },
  warning: { cls: 'rv-alert rv-alert--warning', icon: 'warning' },
  error: { cls: 'rv-alert rv-alert--danger', icon: 'warning' },
}

export const BannerBlock: React.FC<Props> = ({ className, content, style }) => {
  const s = STYLE[style ?? 'info'] ?? STYLE.info
  return (
    <div className={className ? `ws-banner ${className}` : 'ws-banner'} role="note">
      <div className={s.cls}>
        <Icon name={s.icon} size={20} />
        <RichText data={content} enableGutter={false} enableProse={false} />
      </div>
    </div>
  )
}
