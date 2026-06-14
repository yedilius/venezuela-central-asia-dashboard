import { Database } from 'lucide-react';

type SourceCardProps = {
  source: string;
};

export function SourceCard({ source }: SourceCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4">
      <Database className="text-teal-600" size={18} />
      <span className="text-sm font-medium text-navy-900">{source}</span>
    </div>
  );
}
