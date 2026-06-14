type Option = {
  value: string;
  label: string;
};

type FilterPanelProps = {
  filters: {
    labelRu: string;
    labelEs: string;
    value: string;
    options: Option[];
    onChange: (value: string) => void;
  }[];
};

export function FilterPanel({ filters }: FilterPanelProps) {
  return (
    <div className="mb-6 grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-soft md:grid-cols-3 lg:grid-cols-4">
      {filters.map((filter) => (
        <label key={filter.labelRu} className="block">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{filter.labelRu}</span>
          <span className="block text-xs text-slate-400">{filter.labelEs}</span>
          <select
            value={filter.value}
            onChange={(event) => filter.onChange(event.target.value)}
            className="mt-2 w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-navy-900 outline-none ring-teal-500 transition focus:ring-2"
          >
            {filter.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
}
