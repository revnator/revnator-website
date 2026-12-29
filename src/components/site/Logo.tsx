import { ARROW, FRAME, LETTERS, VIEWBOX } from '@/design-system/logo'

type Props = {
  /** dual: on white. reversed: on Growth Green or darker. */
  tone?: 'dual' | 'reversed'
  kind?: 'full' | 'symbol'
  height?: number
  label?: string | null
  className?: string
}

const TONES = {
  dual: {
    frame: 'var(--rv-brand-lagoon)',
    arrow: 'var(--rv-brand-transformation)',
    text: 'var(--rv-brand-lagoon)',
  },
  reversed: { frame: '#FFFFFF', arrow: 'var(--rv-brand-transformation)', text: '#FFFFFF' },
}

// The master logo geometry, drawn inline so it stays sharp and takes the
// token colours. Never stretch it, recolour it outside these tones, or animate
// the letters apart except in the intro (Intro.tsx).
export function Logo({
  tone = 'dual',
  kind = 'full',
  height = 28,
  label = 'Revnator',
  className,
}: Props) {
  const [w, h] = kind === 'full' ? VIEWBOX.logo : VIEWBOX.symbol
  const c = TONES[tone]
  return (
    <svg
      className={className}
      viewBox={`0 0 ${w} ${h}`}
      height={height}
      width={(height * w) / h}
      role={label ? 'img' : undefined}
      aria-label={label ?? undefined}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <path d={FRAME} fill={c.frame} fillRule="evenodd" />
      <path d={ARROW} fill={c.arrow} fillRule="evenodd" />
      {kind === 'full' && LETTERS.map((d, i) => <path key={i} d={d} fill={c.text} />)}
    </svg>
  )
}
