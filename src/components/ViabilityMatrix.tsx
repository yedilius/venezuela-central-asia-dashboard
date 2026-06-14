import type { Product } from '../data/products';

type ViabilityMatrixProps = {
  products: Product[];
};

const labelByCode: Record<string, string> = {
  '130231': 'agar agar',
  '1212': 'seaweed',
  '1604': 'canned fish',
  '1605': 'prepared seafood',
  '0303': 'frozen fish',
  '0304': 'fish fillets',
  '0306': 'crustaceans',
  '0307': 'mollusks',
};

export function ViabilityMatrix({ products }: ViabilityMatrixProps) {
  const marine = products.filter((product) => Object.keys(labelByCode).includes(product.hsCode));

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
      <div className="mb-4 flex flex-wrap justify-between gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
        <span>Y-axis: market potential</span>
        <span>X-axis: logistics complexity</span>
      </div>
      <div className="relative h-[460px] rounded-lg border border-slate-200 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:50%_50%]">
        <div className="absolute left-4 top-4 text-xs font-semibold text-emerald-700">High potential</div>
        <div className="absolute bottom-4 right-4 text-xs font-semibold text-amber-700">High complexity</div>
        {marine.map((product) => (
          <div
            key={product.hsCode}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-navy-900 px-3 py-2 text-xs font-semibold text-white shadow-lg"
            style={{ left: `${product.complexity}%`, bottom: `${product.potential}%` }}
            title={`${product.nameRu} / ${product.nameEs}`}
          >
            {labelByCode[product.hsCode]}
          </div>
        ))}
      </div>
    </div>
  );
}
