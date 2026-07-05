export function SectionTitle({
  eyebrow,
  children,
  className = "",
}: {
  eyebrow?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mb-8 ${className}`}>
      {eyebrow ? <div className="section-kicker mb-3 text-neutral-500">{eyebrow}</div> : null}
      <h2 className="text-balance text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
        {children}
      </h2>
    </div>
  );
}

