import type { ReactNode } from 'react';

type ChartCardProps = {
  titleRu: string;
  titleEs: string;
  children: ReactNode;
  note?: string;
  className?: string;
};

export function ChartCard({ titleRu, titleEs, children, note, className = '' }: ChartCardProps) {
  return (
    <div className={`rounded-lg border border-slate-200 bg-white p-5 shadow-soft ${className}`}>
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-navy-900">{titleRu}</h3>
          <p className="text-sm text-slate-500">{titleEs}</p>
        </div>
        {note && <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">{note}</span>}
      </div>
      {children}
    </div>
  );
}
