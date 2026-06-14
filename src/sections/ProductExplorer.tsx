import { useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartCard } from '../components/ChartCard';
import { FilterPanel } from '../components/FilterPanel';
import { ProductCard } from '../components/ProductCard';
import { SectionHeader } from '../components/SectionHeader';
import { countries, type CountryId } from '../data/countries';
import { products, type ProductCategory } from '../data/products';
import { productTrade } from '../data/trade';

export function ProductExplorer() {
  const [countryId, setCountryId] = useState<CountryId>('kazakhstan');
  const [category, setCategory] = useState<ProductCategory | 'all'>('Marine focus 60%');
  const [hsCode, setHsCode] = useState('all');
  const [year, setYear] = useState('2025');

  const visibleProducts = useMemo(() => {
    return products.filter((product) => (category === 'all' || product.category === category) && (hsCode === 'all' || product.hsCode === hsCode));
  }, [category, hsCode]);

  const chartData = visibleProducts.map((product) => {
    const record = productTrade.find((item) => item.countryId === countryId && item.hsCode === product.hsCode && item.year === Number(year));
    return { hsCode: product.hsCode, value: record?.value ?? 0, potential: product.potential };
  });

  return (
    <section id="products" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <SectionHeader
          eyebrow="Product explorer"
          titleRu="Анализ товарных групп"
          titleEs="Explorador de productos"
          descriptionRu="Морской фокус занимает 60% аналитической логики; дополнительные продукты добавлены для сопоставления экспортного портфеля."
          descriptionEs="El enfoque marino representa el 60% de la lógica analítica; otros productos se incluyen para comparar el portafolio exportador."
        />
        <FilterPanel
          filters={[
            {
              labelRu: 'Страна',
              labelEs: 'País',
              value: countryId,
              options: countries.map((country) => ({ value: country.id, label: `${country.nameRu} / ${country.nameEs}` })),
              onChange: (value) => setCountryId(value as CountryId),
            },
            {
              labelRu: 'Категория',
              labelEs: 'Categoría',
              value: category,
              options: [
                { value: 'all', label: 'Все / Todos' },
                { value: 'Marine focus 60%', label: 'Marine focus 60%' },
                { value: 'Other products 40%', label: 'Other products 40%' },
              ],
              onChange: (value) => setCategory(value as ProductCategory | 'all'),
            },
            {
              labelRu: 'HS-код',
              labelEs: 'Código HS',
              value: hsCode,
              options: [{ value: 'all', label: 'Все HS-коды / Todos' }, ...products.map((product) => ({ value: product.hsCode, label: `${product.hsCode} - ${product.nameRu}` }))],
              onChange: setHsCode,
            },
            {
              labelRu: 'Год',
              labelEs: 'Año',
              value: year,
              options: [{ value: '2025', label: '2025' }],
              onChange: setYear,
            },
          ]}
        />
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <ChartCard titleRu="Стоимость по HS-кодам" titleEs="Valor por código HS" note="USD mln">
            <div className="h-[370px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="hsCode" tick={{ fill: '#475569', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#475569', fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="value" name="Trade value" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
          <div className="grid gap-4 md:grid-cols-2">
            {visibleProducts.map((product) => (
              <ProductCard key={product.hsCode} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
