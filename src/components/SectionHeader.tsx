type SectionHeaderProps = {
  eyebrow?: string;
  titleRu: string;
  titleEs: string;
  descriptionRu?: string;
  descriptionEs?: string;
};

export function SectionHeader({ eyebrow, titleRu, titleEs, descriptionRu, descriptionEs }: SectionHeaderProps) {
  return (
    <div className="mb-8 max-w-4xl">
      {eyebrow && <div className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal-600">{eyebrow}</div>}
      <h2 className="text-3xl font-semibold text-navy-900">{titleRu}</h2>
      <p className="mt-1 text-xl font-medium text-navy-500">{titleEs}</p>
      {(descriptionRu || descriptionEs) && (
        <div className="mt-4 space-y-1 text-sm leading-6 text-slate-600">
          {descriptionRu && <p>{descriptionRu}</p>}
          {descriptionEs && <p>{descriptionEs}</p>}
        </div>
      )}
    </div>
  );
}
