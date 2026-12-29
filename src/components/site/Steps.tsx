// The stepped columns: six columns climbing at an even rate, each one ramp
// step lighter, the last in Gold. Flat fills, square corners. With data-art
// the columns grow upward from their base on first view (.ws-steps in CSS).
type Props = { className?: string; tone?: 'dark' | 'light'; columns?: number; 'data-art'?: string };

const DARK = ['var(--rv-lagoon-800)', 'var(--rv-lagoon-600)', 'var(--rv-lagoon-500)', 'var(--rv-lagoon-400)', 'var(--rv-lagoon-300)', 'var(--rv-gold-300)'];
const LIGHT = ['var(--rv-lagoon-50)', 'var(--rv-lagoon-100)', 'var(--rv-lagoon-200)', 'var(--rv-lagoon-300)', 'var(--rv-lagoon-500)', 'var(--rv-gold-300)'];

export function Steps({ className, tone = 'dark', columns = 6, ...rest }: Props) {
  const ramp = tone === 'dark' ? DARK : LIGHT;
  const colW = 600 / columns;
  return (
    <svg
      className={`ws-steps${className ? ` ${className}` : ''}`}
      viewBox="0 0 600 600"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      data-art={rest['data-art']}
    >
      {Array.from({ length: columns }, (_, i) => {
        const h = 600 * (0.3 + (i / (columns - 1)) * 0.6);
        const fill = ramp[Math.round((i / (columns - 1)) * (ramp.length - 1))];
        return <rect key={i} x={i * colW} y={600 - h} width={colW + 0.5} height={h} fill={fill} style={{ ['--i' as string]: i }} />;
      })}
    </svg>
  );
}
