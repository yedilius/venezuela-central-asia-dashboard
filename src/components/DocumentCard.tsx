import { FileCheck2 } from 'lucide-react';

type DocumentCardProps = {
  ru: string;
  es: string;
};

export function DocumentCard({ ru, es }: DocumentCardProps) {
  return (
    <div className="flex gap-3 rounded-lg border border-slate-200 bg-white p-4">
      <div className="mt-0.5 text-teal-600">
        <FileCheck2 size={20} />
      </div>
      <div>
        <h3 className="font-semibold text-navy-900">{ru}</h3>
        <p className="text-sm text-slate-500">{es}</p>
      </div>
    </div>
  );
}
