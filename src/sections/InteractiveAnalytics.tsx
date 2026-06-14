import { useMemo, useState } from 'react';
import { ChartCard } from '../components/ChartCard';
import { DonutBreakdownChart } from '../components/DonutBreakdownChart';
import { FilterPanel } from '../components/FilterPanel';
import { ProductTreemap } from '../components/ProductTreemap';
import { SectionHeader } from '../components/SectionHeader';
import { countries, type CountryId } from '../data/countries';
import type { InteractiveFilters } from '../data/interactiveAnalytics';
import { products, type ProductCategory } from '../data/products';

const years = [2019, 2020, 2021, 2022, 2023, 2024, 2025];

export function InteractiveAnalytics() {
  const [filters, setFilters] = useState<InteractiveFilters>({
    selectedCountry: 'kazakhstan',
    selectedCategory: 'all',
    selectedHsCode: 'all',
    selectedYear: 2025,
  });

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch = filters.selectedCategory === 'all' || product.category === filters.selectedCategory;
      const hsMatch = filters.selectedHsCode === 'all' || product.hsCode === filters.selectedHsCode;
      return categoryMatch && hsMatch;
    });
  }, [filters.selectedCategory, filters.selectedHsCode]);

  const updateCountry = (selectedCountry: CountryId) => setFilters((current) => ({ ...current, selectedCountry }));

  const updateCategory = (selectedCategory: ProductCategory | 'all') => {
    setFilters((current) => ({
      ...current,
      selectedCategory,
      selectedHsCode: 'all',
    }));
  };

  const updateHsCode = (selectedHsCode: string) => {
    const product = products.find((item) => item.hsCode === selectedHsCode);
    setFilters((current) => ({
      ...current,
      selectedHsCode,
      selectedCategory: product?.category ?? current.selectedCategory,
    }));
  };

  const updateYear = (selectedYear: number) => setFilters((current) => ({ ...current, selectedYear }));

  return (
    <section id="interactive" className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <SectionHeader
          eyebrow="Interactive analytics"
          titleRu="Интерактивная аналитика"
          titleEs="Analítica interactiva"
          descriptionRu="Визуализации работают с общим состоянием фильтров: страна, категория, HS-код и год."
          descriptionEs="Las visualizaciones comparten filtros comunes: país, categoría, código HS y año."
        />
        <FilterPanel
          filters={[
            {
              labelRu: 'Страна',
              labelEs: 'País',
              value: filters.selectedCountry,
              options: countries.map((country) => ({ value: country.id, label: `${country.nameRu} / ${country.nameEs}` })),
              onChange: (value) => updateCountry(value as CountryId),
            },
            {
              labelRu: 'Категория',
              labelEs: 'Categoría',
              value: filters.selectedCategory,
              options: [
                { value: 'all', label: 'Все категории / Todas' },
                { value: 'Marine focus 60%', label: 'Marine focus 60%' },
                { value: 'Other products 40%', label: 'Other products 40%' },
              ],
              onChange: (value) => updateCategory(value as ProductCategory | 'all'),
            },
            {
              labelRu: 'HS-код',
              labelEs: 'Código HS',
              value: filters.selectedHsCode,
              options: [
                { value: 'all', label: 'Все HS-коды / Todos' },
                ...products
                  .filter((product) => filters.selectedCategory === 'all' || product.category === filters.selectedCategory)
                  .map((product) => ({ value: product.hsCode, label: `${product.hsCode} - ${product.nameRu}` })),
              ],
              onChange: updateHsCode,
            },
            {
              labelRu: 'Год',
              labelEs: 'Año',
              value: String(filters.selectedYear),
              options: years.map((year) => ({ value: String(year), label: String(year) })),
              onChange: (value) => updateYear(Number(value)),
            },
          ]}
        />

        <div className="mb-6 grid gap-4 md:grid-cols-4">
          <MetricTile titleRu="Выбранная страна" titleEs="País seleccionado" value={countries.find((country) => country.id === filters.selectedCountry)?.nameRu ?? 'n/a'} />
          <MetricTile titleRu="Категория" titleEs="Categoría" value={filters.selectedCategory === 'all' ? 'Все / Todas' : filters.selectedCategory} />
          <MetricTile titleRu="HS-код" titleEs="Código HS" value={filters.selectedHsCode === 'all' ? 'Все / Todos' : filters.selectedHsCode} />
          <MetricTile titleRu="Товаров в выборке" titleEs="Productos filtrados" value={String(filteredProducts.length)} />
        </div>

        <div className="grid gap-5 xl:grid-cols-2">
          <ChartCard titleRu="Круговая диаграмма структуры" titleEs="Donut breakdown chart" note="click filters">
            <DonutBreakdownChart
              selectedCategory={filters.selectedCategory}
              selectedHsCode={filters.selectedHsCode}
              onCategorySelect={updateCategory}
              onHsCodeSelect={updateHsCode}
            />
          </ChartCard>

          <ChartCard titleRu="Диаграмма дерева товаров" titleEs="Product treemap" note="Power BI-style">
            <ProductTreemap
              selectedCategory={filters.selectedCategory}
              selectedHsCode={filters.selectedHsCode}
              onCategorySelect={updateCategory}
              onHsCodeSelect={updateHsCode}
            />
          </ChartCard>
        </div>
      </div>
    </section>
  );
}

function MetricTile({ titleRu, titleEs, value }: { titleRu: string; titleEs: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{titleRu}</p>
      <p className="text-xs text-slate-400">{titleEs}</p>
      <p className="mt-3 truncate text-lg font-semibold text-navy-900" title={value}>{value}</p>
    </div>
  );
}
