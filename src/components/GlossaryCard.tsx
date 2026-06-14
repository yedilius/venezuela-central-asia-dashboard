type GlossaryCardProps = {
  term: string;
  translation: string;
};

export function GlossaryCard({ term, translation }: GlossaryCardProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <h3 className="font-semibold text-navy-900">{term}</h3>
      <p className="text-sm text-slate-500">{translation}</p>
    </div>
  );
}
