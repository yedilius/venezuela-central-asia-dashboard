import { useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartCard } from '../components/ChartCard';
import { CountryCard } from '../components/CountryCard';
import { FilterPanel } from '../components/FilterPanel';
import { SectionHeader } from '../components/SectionHeader';
import { countries, type CountryId } from '../data/countries';
import { tradeRecords } from '../data/trade';

export function CountryComparison() {
  const [countryId, setCountryId] = useState<CountryId | 'all'>('all');
  const [metric, setMetric] = useState('value');
  const [period, setPeriod] = useState('2025');

  const data = useMemo(() => {
    return tradeRecords
      .filter((record) => (countryId === 'all' ? true : record.countryId === countryId))
      .filter((record) => (period === 'all' ? true : record.year === Number(period)))
      .map((record) => {
        const country = countries.find((item) => item.id === record.countryId);
        return {
          country: country?.nameRu ?? record.countryId,
          year: record.year,
          exports: record.exports,
          imports: record.imports,
          balance: Number((record.exports - record.imports).toFixed(1)),
        };
      });
  }, [countryId, period]);

  return (
    <section id="comparison" className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <SectionHeader
          eyebrow="Country comparison"
          titleRu="Сравнение стран"
          titleEs="Comparación de países"
          descriptionRu="Фильтры позволяют переключать рынок, показатель и период для первичного сравнения торгового профиля."
          descriptionEs="Los filtros permiten cambiar mercado, indicador y período para comparar el perfil comercial inicial."
        />
        <FilterPanel
          filters={[
            {
              labelRu: 'Страна',
              labelEs: 'País',
              value: countryId,
              options: [{ value: 'all', label: 'Все страны / Todos' }, ...countries.map((country) => ({ value: country.id, label: `${country.nameRu} / ${country.nameEs}` }))],
              onChange: (value) => setCountryId(value as CountryId | 'all'),
            },
            {
              labelRu: 'Показатель',
              labelEs: 'Indicador',
              value: metric,
              options: [
                { value: 'value', label: 'Экспорт / импорт' },
                { value: 'balance', label: 'Торговый баланс' },
              ],
              onChange: setMetric,
            },
            {
              labelRu: 'Период',
              labelEs: 'Período',
              value: period,
              options: [{ value: 'all', label: '2019-2025' }, ...[2019, 2020, 2021, 2022, 2023, 2024, 2025].map((year) => ({ value: String(year), label: String(year) }))],
              onChange: setPeriod,
            },
          ]}
        />
        <div className="grid gap-5 lg:grid-cols-2">
          <ChartCard titleRu="Экспорт / импорт" titleEs="Exportaciones / importaciones" note="USD mln">
            <div className="h-[340px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey={period === 'all' ? 'year' : 'country'} tick={{ fill: '#475569', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#475569', fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="exports" name="Экспорт / Export" fill="#14b8a6" radius={[4, 4, 0, 0]} hide={metric === 'balance'} />
                  <Bar dataKey="imports" name="Импорт / Import" fill="#0d3156" radius={[4, 4, 0, 0]} hide={metric === 'balance'} />
                  <Bar dataKey="balance" name="Баланс / Balance" fill="#10b981" radius={[4, 4, 0, 0]} hide={metric !== 'balance'} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
          <ChartCard titleRu="Торговый баланс" titleEs="Balanza comercial" note="exports - imports">
            <div className="h-[340px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey={period === 'all' ? 'year' : 'country'} tick={{ fill: '#475569', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#475569', fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="balance" name="Trade balance" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {countries.map((country) => (
            <CountryCard key={country.id} country={country} />
          ))}
        </div>
      </div>
    </section>
  );
}
