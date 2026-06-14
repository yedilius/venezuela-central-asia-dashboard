import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { RotateCcw } from 'lucide-react';
import { categoryBreakdown } from '../data/interactiveAnalytics';
import { products, type ProductCategory } from '../data/products';

type DonutBreakdownChartProps = {
  selectedCategory: ProductCategory | 'all';
  selectedHsCode: string;
  onCategorySelect: (category: ProductCategory | 'all') => void;
  onHsCodeSelect: (hsCode: string) => void;
};

type DonutSlice = {
  key: string;
  name: string;
  nameRu: string;
  nameEs: string;
  value: number;
  color: string;
  category?: ProductCategory;
  hsCode?: string;
};

const palette = ['#14b8a6', '#0d3156', '#10b981', '#38bdf8', '#64748b', '#22c55e', '#0f766e', '#1d4ed8', '#84cc16', '#0891b2', '#475569', '#059669'];

export function DonutBreakdownChart({ selectedCategory, selectedHsCode, onCategorySelect, onHsCodeSelect }: DonutBreakdownChartProps) {
  const isDetail = selectedCategory !== 'all';
  const data: DonutSlice[] = isDetail
    ? products
        .filter((product) => product.category === selectedCategory)
        .map((product, index) => ({
          key: product.hsCode,
          name: `${product.hsCode} ${product.nameRu} / ${product.nameEs}`,
          nameRu: `${product.hsCode} ${product.nameRu}`,
          nameEs: product.nameEs,
          value: product.potential,
          color: palette[index % palette.length],
          hsCode: product.hsCode,
          category: product.category,
        }))
    : categoryBreakdown.map((item) => ({
        key: item.key,
        name: `${item.nameRu} / ${item.nameEs}`,
        nameRu: item.nameRu,
        nameEs: item.nameEs,
        value: item.value,
        color: item.color,
        category: item.key,
      }));

  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
      <div className="relative h-[330px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip
              formatter={(value, _name, item) => {
                const payload = item.payload as DonutSlice;
                const numericValue = Number(value ?? 0);
                return [`${numericValue.toFixed(1)} (${((numericValue / total) * 100).toFixed(1)}%)`, payload.nameEs];
              }}
            />
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius="58%"
              outerRadius="84%"
              paddingAngle={2}
              stroke="#ffffff"
              strokeWidth={3}
              onClick={(slice) => {
                const payload = slice as unknown as DonutSlice;
                if (payload.hsCode) {
                  onHsCodeSelect(payload.hsCode);
                } else if (payload.category) {
                  onCategorySelect(payload.category);
                }
              }}
            >
              {data.map((entry) => (
                <Cell
                  key={entry.key}
                  fill={entry.color}
                  opacity={entry.hsCode && selectedHsCode !== 'all' && selectedHsCode !== entry.hsCode ? 0.35 : 1}
                  className="cursor-pointer outline-none transition-opacity"
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-3xl font-semibold text-navy-900">{isDetail ? data.length : '60/40'}</p>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{isDetail ? 'HS codes' : 'portfolio'}</p>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h4 className="font-semibold text-navy-900">{isDetail ? 'Детализация HS-кодов' : 'Структура портфеля'}</h4>
            <p className="text-sm text-slate-500">{isDetail ? 'Detalle por códigos HS' : 'Estructura del portafolio'}</p>
          </div>
          {isDetail && (
            <button
              type="button"
              onClick={() => onCategorySelect('all')}
              className="rounded-md border border-slate-200 p-2 text-slate-500 transition hover:border-teal-300 hover:text-teal-700"
              aria-label="Reset donut breakdown"
            >
              <RotateCcw size={17} />
            </button>
          )}
        </div>
        {data.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => (item.hsCode ? onHsCodeSelect(item.hsCode) : onCategorySelect(item.category ?? 'all'))}
            className={`w-full rounded-md border p-3 text-left transition ${
              item.hsCode && selectedHsCode === item.hsCode ? 'border-teal-400 bg-teal-50' : 'border-slate-200 bg-white hover:border-teal-300'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span>
                  <span className="block text-sm font-semibold text-navy-900">{item.nameRu}</span>
                  <span className="block text-xs text-slate-500">{item.nameEs}</span>
                </span>
              </span>
              <span className="text-sm font-semibold text-navy-900">{((item.value / total) * 100).toFixed(0)}%</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
