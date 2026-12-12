/** 30-day visits chart: hard-edged bars in the site's style, no chart library. */
export function BarChart({ data }: { data: { day: string; views: number; visitors: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.views));
  const W = 600;
  const H = 160;
  const bw = W / data.length;
  return (
    <figure>
      <svg
        viewBox={`0 0 ${W} ${H + 24}`}
        className="w-full"
        role="img"
        aria-label="Page views per day, last 30 days"
      >
        {[0.5, 1].map((f) => (
          <line
            key={f}
            x1={0}
            x2={W}
            y1={H - H * f}
            y2={H - H * f}
            stroke="var(--line)"
            strokeDasharray="2 4"
          />
        ))}
        {data.map((d, i) => {
          const h = (d.views / max) * H;
          const hv = (d.visitors / max) * H;
          return (
            <g key={d.day}>
              <rect x={i * bw + 2} y={H - h} width={bw - 4} height={h} fill="var(--yellow)">
                <title>{`${d.day}: ${d.views} views, ${d.visitors} visitors`}</title>
              </rect>
              <rect x={i * bw + 2} y={H - hv} width={bw - 4} height={2} fill="var(--orange)" />
            </g>
          );
        })}
        <line x1={0} x2={W} y1={H} y2={H} stroke="var(--fg-muted)" />
        {data.map((d, i) =>
          i % 5 === 0 || i === data.length - 1 ? (
            <text
              key={d.day}
              x={i * bw + bw / 2}
              y={H + 16}
              textAnchor="middle"
              fontSize="10"
              fill="var(--fg-muted)"
              fontFamily="var(--font-mono)"
            >
              {d.day.slice(5)}
            </text>
          ) : null,
        )}
      </svg>
      <figcaption className="text-muted mt-1 font-mono text-xs">
        <span className="text-accent-ink">■</span> views ·{' '}
        <span className="text-orange-ink">▬</span> unique visitors (daily hash) · max {max}
      </figcaption>
    </figure>
  );
}
