import { useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartCard } from '../components/ChartCard';
import { EmptyState } from '../components/EmptyState';
import { FilterPanel } from '../components/FilterPanel';
import { SectionHeader } from '../components/SectionHeader';
import { countries, type CountryId } from '../data/countries';
import { products } from '../data/products';
import { productTrade, supplierRanking, tradeRecords } from '../data/trade';

const marineCodes = ['0303', '0304', '0306', '0307', '1604', '1605', '1212', '130231'];

export function MarineDashboard() {
  const [countryId, setCountryId] = useState<CountryId>('kazakhstan');
  const [hsCode, setHsCode] = useState('all');

  const lineData = tradeRecords
    .filter((record) => record.countryId === countryId)
    .map((record) => ({ year: record.year, marineImports: record.marineImports }));

  const barData = marineCodes
    .filter((code) => hsCode === 'all' || code === hsCode)
    .map((code) => {
      const product = products.find((item) => item.hsCode === code);
      const record = productTrade.find((item) => item.countryId === countryId && item.hsCode === code);
      return { hsCode: code, name: product?.nameRu ?? code, value: record?.value ?? 0 };
    });

  const heatmap = useMemo(() => {
    return countries.map((country) => ({
      country,
      values: marineCodes.map((code) => productTrade.find((item) => item.countryId === country.id && item.hsCode === code)?.value ?? 0),
    }));
  }, []);

  const hasUnknownSeaweed = barData.some((item) => item.hsCode === '1212' && item.value === 0);

  return (
    <section id="marine" className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <SectionHeader
          eyebrow="Marine dashboard"
          titleRu="Морская продукция"
          titleEs="Productos marinos"
          descriptionRu="Главный интерактивный раздел по рыбной продукции, морепродуктам, водорослям и агар-агару."
          descriptionEs="Sección principal interactiva sobre productos pesqueros, mariscos, algas y agar agar."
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
              labelRu: 'HS-код',
              labelEs: 'Código HS',
              value: hsCode,
              options: [{ value: 'all', label: 'Все marine HS / Todos' }, ...products.filter((product) => marineCodes.includes(product.hsCode)).map((product) => ({ value: product.hsCode, label: `${product.hsCode} - ${product.nameRu}` }))],
              onChange: setHsCode,
            },
          ]}
        />
        <div className="grid gap-5 lg:grid-cols-2">
          <ChartCard titleRu="Динамика 2019-2025" titleEs="Dinámica 2019-2025" note="marine imports index">
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="year" tick={{ fill: '#475569', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#475569', fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="marineImports" name="Marine imports" stroke="#14b8a6" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
          <ChartCard titleRu="Товары по HS-кодам" titleEs="Productos por códigos HS" note="USD mln">
            {hasUnknownSeaweed && hsCode === '1212' ? (
              <EmptyState />
            ) : (
              <div className="h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="hsCode" tick={{ fill: '#475569', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#475569', fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="value" name="Value" fill="#0d3156" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </ChartCard>
          <ChartCard titleRu="Heatmap: страна × HS-код" titleEs="Mapa de calor: país × código HS" className="lg:col-span-2">
            <div className="overflow-x-auto">
              <div className="min-w-[820px]">
                <div className="grid grid-cols-[160px_repeat(8,1fr)] gap-2 text-xs font-semibold text-slate-500">
                  <div />
                  {marineCodes.map((code) => (
                    <div key={code} className="text-center">HS {code}</div>
                  ))}
                </div>
                <div className="mt-2 space-y-2">
                  {heatmap.map((row) => (
                    <div key={row.country.id} className="grid grid-cols-[160px_repeat(8,1fr)] gap-2">
                      <div className="rounded-md bg-white p-3 text-sm font-semibold text-navy-900">{row.country.nameRu}</div>
                      {row.values.map((value, index) => (
                        <div
                          key={`${row.country.id}-${marineCodes[index]}`}
                          className="rounded-md p-3 text-center text-sm font-semibold text-navy-900"
                          style={{ backgroundColor: value === 0 ? '#f1f5f9' : `rgba(20, 184, 166, ${Math.min(0.18 + value / 10, 0.86)})` }}
                        >
                          {value === 0 ? 'n/a' : value.toFixed(1)}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ChartCard>
          <ChartCard titleRu="Supplier ranking" titleEs="Ranking de proveedores" note="relative index">
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={supplierRanking} layout="vertical" margin={{ left: 50 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" tick={{ fill: '#475569', fontSize: 12 }} />
                  <YAxis dataKey="supplier" type="category" tick={{ fill: '#475569', fontSize: 12 }} width={120} />
                  <Tooltip />
                  <Bar dataKey={countryId} fill="#10b981" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
          <div className="rounded-lg border border-teal-200 bg-white p-6 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-600">Venezuela opportunity</p>
            <h3 className="mt-3 text-2xl font-semibold text-navy-900">Агар-агар, водоросли и готовая продукция как первый коммерческий коридор</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Для начальной валидации рынка приоритетны позиции с более простой логистикой: 1604, 1605, 1212 и 130231. Холодная цепь по 0303, 0304, 0306 и 0307 требует отдельной проверки маршрута, reefer capacity, документов и температурного режима.
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Para la validación inicial se priorizan productos con logística más simple. La cadena de frío requiere verificación específica de ruta, capacidad reefer, documentación y control de temperatura.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
