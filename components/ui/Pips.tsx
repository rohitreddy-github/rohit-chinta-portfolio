export function Pips({ level, max = 4, label }: { level: number; max?: number; label: string }) {
  return (
    <span className="pips" role="img" aria-label={label}>
      {Array.from({ length: max }, (_, i) => (
        <i key={i} data-on={i < level} />
      ))}
    </span>
  );
}
