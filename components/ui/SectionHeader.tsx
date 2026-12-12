export function SectionHeader({
  stage,
  stageLabel = 'STAGE',
  title,
  comment,
  id,
}: {
  stage: number;
  stageLabel?: string;
  title: string;
  comment: string;
  id: string;
}) {
  return (
    <header className="mb-10 flex flex-col items-start gap-4 md:mb-14">
      <span className="stage-plate" aria-hidden="true">
        <span>{stageLabel}</span>
        <span>{String(stage).padStart(2, '0')}</span>
      </span>
      <h2 id={id} className="text-h2">
        <span className="sr-only">
          {stageLabel} {String(stage).padStart(2, '0')}:{' '}
        </span>
        {title}
      </h2>
      <p className="text-muted font-mono text-sm">{comment}</p>
    </header>
  );
}
