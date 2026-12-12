import { pixelPath } from '@/lib/pixel';

export function PixelIcon({
  rows,
  size = 16,
  className,
  title,
}: {
  rows: readonly string[];
  size?: number;
  className?: string;
  title?: string;
}) {
  const w = Math.max(...rows.map((r) => r.length));
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${w} ${rows.length}`}
      shapeRendering="crispEdges"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      <path d={pixelPath(rows)} fill="currentColor" />
    </svg>
  );
}
