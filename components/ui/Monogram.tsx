import { MONOGRAM } from '@/lib/pixel';

/** RNRC monogram: yellow plate with a pixel notch. */
export function Monogram({ size = 26, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${MONOGRAM.size} ${MONOGRAM.size}`}
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <path d={MONOGRAM.plate} fill="var(--yellow)" />
      <path d={MONOGRAM.letters} fill="var(--on-accent)" />
    </svg>
  );
}
