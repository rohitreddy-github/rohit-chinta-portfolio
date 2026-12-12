import { pixelPath } from '@/lib/pixel';

const DRONE = ['X.....X', '.XXXXX.', '..XXX..', '.X...X.'];
const COLS = 6;
const ROWS = 3;
const GAP = 22;

/** 18 candidate hover positions; the drone hops only twice (a "movement-aware" policy). */
export function UavIllustration({ label }: { label: string }) {
  const w = (COLS - 1) * GAP + 24;
  const h = (ROWS - 1) * GAP + 30;
  return (
    <svg
      viewBox={`-12 -18 ${w} ${h}`}
      className="uav w-full max-w-[340px]"
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
    >
      {Array.from({ length: COLS * ROWS }, (_, i) => {
        const x = (i % COLS) * GAP;
        const y = Math.floor(i / COLS) * GAP;
        return <rect key={i} x={x - 1.5} y={y - 1.5} width={3} height={3} fill="var(--fg-muted)" />;
      })}
      <g className="uav-drone">
        <path d={pixelPath(DRONE, -3.5, -10)} fill="var(--yellow)" />
        <rect x={-0.5} y={-6} width={1} height={4} fill="var(--yellow)" opacity="0.5" />
      </g>
    </svg>
  );
}
