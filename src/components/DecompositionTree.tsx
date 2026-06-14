import { ChevronRight } from 'lucide-react';
import { countries, type CountryId } from '../data/countries';
import { products, type Product, type ProductCategory } from '../data/products';

type DecompositionTreeProps = {
  selectedCountry: CountryId;
  selectedCategory: ProductCategory | 'all';
  selectedHsCode: string;
  onCountrySelect: (country: CountryId) => void;
  onCategorySelect: (category: ProductCategory) => void;
  onHsCodeSelect: (hsCode: string) => void;
};

const productShortName: Record<string, { ru: string; es: string }> = {
  '0303': { ru: 'Замороженная рыба', es: 'Frozen fish' },
  '0304': { ru: 'Рыбное филе', es: 'Fish fillets' },
  '0306': { ru: 'Ракообразные', es: 'Crustaceans' },
  '0307': { ru: 'Моллюски', es: 'Mollusks' },
  '1604': { ru: 'Готовая или консервированная рыба', es: 'Prepared fish' },
  '1605': { ru: 'Готовые морепродукты', es: 'Prepared seafood' },
  '1212': { ru: 'Водоросли', es: 'Seaweed' },
  '130231': { ru: 'Агар-агар', es: 'Agar agar' },
};

function categoryLabel(category: ProductCategory) {
  return category === 'Marine focus 60%'
    ? { ru: 'Морская продукция', es: 'Marine products' }
    : { ru: 'Прочие товары', es: 'Other products' };
}

function regimeLabel(countryId: CountryId) {
  return countryId === 'uzbekistan'
    ? { ru: 'Национальный таможенный режим', es: 'National customs regime' }
    : { ru: 'Таможенный режим ЕАЭС', es: 'EAEU customs regime' };
}

function logisticsLabel(product?: Product) {
  return product?.logistics === 'cold-chain'
    ? { ru: 'Требуется холодовая цепь', es: 'Cold chain required' }
    : { ru: 'Более простая логистика', es: 'Easier logistics' };
}

export function DecompositionTree({ selectedCountry, selectedCategory, selectedHsCode, onCountrySelect, onCategorySelect, onHsCodeSelect }: DecompositionTreeProps) {
  const country = countries.find((item) => item.id === selectedCountry) ?? countries[0];
  const currentCategory: ProductCategory = selectedCategory === 'all' ? 'Marine focus 60%' : selectedCategory;
  const categoryProducts = products.filter((product) => product.category === currentCategory);
  const selectedProduct = categoryProducts.find((product) => product.hsCode === selectedHsCode) ?? categoryProducts[0];
  const category = categoryLabel(currentCategory);
  const productName = productShortName[selectedProduct.hsCode] ?? { ru: selectedProduct.nameRu, es: selectedProduct.nameEs };
  const regime = regimeLabel(country.id);
  const logistics = logisticsLabel(selectedProduct);

  const breadcrumb = [
    country.nameRu,
    category.ru,
    `HS ${selectedProduct.hsCode}`,
    regime.ru,
    logistics.ru,
  ];

  return (
    <div>
      <div className="mb-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Selected path</p>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm font-semibold text-navy-900">
          {breadcrumb.map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-2">
              {item}
              {index < breadcrumb.length - 1 && <ChevronRight size={15} className="text-teal-600" />}
            </span>
          ))}
        </div>
      </div>
      <div className="grid gap-4 xl:grid-cols-5">
        <div className="rounded-lg border border-slate-200 bg-white p-3">
          <TreeColumnTitle ru="Страна" es="Country" />
          {countries.map((item) => (
            <TreeNode key={item.id} active={item.id === selectedCountry} title={item.nameRu} subtitle={item.nameEs} onClick={() => onCountrySelect(item.id)} />
          ))}
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-3">
          <TreeColumnTitle ru="Категория" es="Category" />
          {(['Marine focus 60%', 'Other products 40%'] as ProductCategory[]).map((item) => {
            const label = categoryLabel(item);
            return <TreeNode key={item} active={item === currentCategory} title={label.ru} subtitle={label.es} onClick={() => onCategorySelect(item)} />;
          })}
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-3 xl:col-span-1">
          <TreeColumnTitle ru="HS-код" es="HS code" />
          <div className="max-h-[330px] space-y-2 overflow-auto pr-1">
            {categoryProducts.map((product) => (
              <TreeNode
                key={product.hsCode}
                active={product.hsCode === selectedProduct.hsCode}
                title={`HS ${product.hsCode}`}
                subtitle={productShortName[product.hsCode]?.es ?? product.nameEs}
                onClick={() => onHsCodeSelect(product.hsCode)}
              />
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-3">
          <TreeColumnTitle ru="Режим" es="Regime" />
          <TreeNode active title={regime.ru} subtitle={regime.es} onClick={() => undefined} />
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-3">
          <TreeColumnTitle ru="Логистика" es="Logistics" />
          <TreeNode active title={logistics.ru} subtitle={logistics.es} onClick={() => undefined} />
        </div>
      </div>
      <div className="mt-4 rounded-lg bg-navy-900 p-4 text-sm text-white">
        <span className="font-semibold">{country.nameEs}</span>
        <span className="text-slate-300"> → {category.es} → {selectedProduct.hsCode} {productName.es} → {regime.es} → {logistics.es}</span>
      </div>
    </div>
  );
}

function TreeColumnTitle({ ru, es }: { ru: string; es: string }) {
  return (
    <div className="mb-3 border-b border-slate-100 pb-3">
      <h4 className="text-sm font-semibold text-navy-900">{ru}</h4>
      <p className="text-xs text-slate-500">{es}</p>
    </div>
  );
}

function TreeNode({ active, title, subtitle, onClick }: { active: boolean; title: string; subtitle: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`mb-2 w-full rounded-md border px-3 py-2 text-left transition ${
        active ? 'border-teal-400 bg-teal-50 shadow-sm' : 'border-slate-200 bg-white hover:border-teal-300 hover:bg-slate-50'
      }`}
    >
      <span className="block text-sm font-semibold text-navy-900">{title}</span>
      <span className="block text-xs text-slate-500">{subtitle}</span>
    </button>
  );
}
