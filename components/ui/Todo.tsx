/**
 * Visible placeholder for information Rohit still has to provide (spec: "leave a visible TODO(ROHIT)").
 * Search the codebase for "TODO(ROHIT)" to find them all.
 */
export function Todo({ children }: { children: string }) {
  return (
    <p
      className="border-orange text-orange-ink my-2 border border-dashed px-2 py-1 font-mono text-xs"
      data-todo
    >
      {children}
    </p>
  );
}
