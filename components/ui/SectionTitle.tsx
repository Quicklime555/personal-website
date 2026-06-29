export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 mb-6">
      {children}
    </h2>
  );
}
