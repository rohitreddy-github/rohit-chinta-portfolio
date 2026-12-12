export function Stamp({ top, bottom }: { top: string; bottom: string }) {
  return (
    <span className="stamp" aria-hidden="true">
      <span>{top}</span>
      <span>{bottom}</span>
    </span>
  );
}
