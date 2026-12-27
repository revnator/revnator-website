import { icons, type IconName } from '@/design-system/icons'

type Props = { name: IconName; size?: 16 | 20 | 24 | 32; label?: string; className?: string }

// Accelerator icon: 24px grid, square caps, mitred joins. 16px icons get a
// heavier relative stroke so they render at about 1.25px.
export function Icon({ name, size = 20, label, className }: Props) {
  const paths = icons[name] as readonly string[]
  return (
    <svg
      className={className ? `rv-icon ${className}` : 'rv-icon'}
      data-icon={name}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={size <= 16 ? 1.75 : 1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {paths.map((d, i) =>
        d.startsWith('F:') ? (
          <path key={i} d={d.slice(2)} fill="currentColor" stroke="none" />
        ) : (
          <path key={i} d={d} />
        ),
      )}
    </svg>
  )
}
