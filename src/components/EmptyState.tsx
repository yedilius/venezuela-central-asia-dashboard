export function EmptyState() {
  return (
    <div className="flex min-h-[220px] items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
      <div>
        <p className="font-semibold text-navy-900">Данные подлежат уточнению</p>
        <p className="text-sm text-slate-500">Los datos están sujetos a verificación</p>
      </div>
    </div>
  );
}
