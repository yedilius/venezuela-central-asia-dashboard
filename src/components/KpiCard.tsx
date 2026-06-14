import type { LucideIcon } from 'lucide-react';

type KpiCardProps = {
  icon: LucideIcon;
  labelRu: string;
  labelEs: string;
  value: string;
  detail: string;
};

export function KpiCard({ icon: Icon, labelRu, labelEs, value, detail }: KpiCardProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
      <div className="mb-5 flex items-start justify-between">
        <div className="rounded-lg bg-teal-50 p-3 text-teal-700">
          <Icon size={22} />
        </div>
        <div className="text-right text-3xl font-semibold text-navy-900">{value}</div>
      </div>
      <p className="text-sm font-semibold text-navy-900">{labelRu}</p>
      <p className="text-sm text-slate-500">{labelEs}</p>
      <p className="mt-4 text-xs leading-5 text-slate-500">{detail}</p>
    </div>
  );
}
