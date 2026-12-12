/** Horizontal terminal-style flow for the VCCI pipeline (§7 R3). Wraps on narrow screens. */
export function Pipeline({ steps, label }: { steps: string[]; label: string }) {
  return (
    <div className="term">
      <div className="term-bar">
        <span className="term-btns" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{label}</span>
      </div>
      <ol className="term-body flex flex-wrap items-center gap-x-2 gap-y-2 text-[0.82rem]">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            <span
              className={
                i === steps.length - 1
                  ? 'border-yellow bg-yellow text-on-accent border px-2 py-0.5'
                  : 'border-line border px-2 py-0.5'
              }
            >
              {s}
            </span>
            {i < steps.length - 1 ? (
              <span aria-hidden="true" className="text-accent-ink">
                →
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
