import type { Product } from '../data/products';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-600">HS {product.hsCode}</p>
          <h3 className="mt-2 font-semibold text-navy-900">{product.nameRu}</h3>
          <p className="text-sm text-slate-500">{product.nameEs}</p>
        </div>
        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${product.logistics === 'cold-chain' ? 'bg-sky-50 text-sky-700' : 'bg-emerald-50 text-emerald-700'}`}>
          {product.logistics === 'cold-chain' ? 'Cold chain' : 'Easier'}
        </span>
      </div>
      <div className="mt-4 h-2 rounded-full bg-slate-100">
        <div className="h-2 rounded-full bg-teal-500" style={{ width: `${product.potential}%` }} />
      </div>
      <p className="mt-2 text-xs text-slate-500">Market potential index: {product.potential}</p>
    </div>
  );
}
