export function ImagePlaceholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br from-ink/10 to-ink/5 border border-dashed border-ink/20 text-center px-4 ${className}`}
    >
      <span className="text-xs font-semibold uppercase tracking-wide text-muted">
        {label}
      </span>
    </div>
  );
}
