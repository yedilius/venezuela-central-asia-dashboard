import { Anchor, BarChart3, Globe2 } from 'lucide-react';
import { countries } from '../data/countries';
import { KpiCard } from '../components/KpiCard';

export function Overview() {
  return (
    <section id="overview" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <h1 className="max-w-5xl text-4xl font-semibold leading-tight text-navy-900 lg:text-6xl">
              Потенциал экспорта морской продукции Венесуэлы в Центральную Азию
            </h1>
            <p className="mt-4 max-w-4xl text-2xl font-medium leading-9 text-navy-500">
              Potencial de exportación de productos pesqueros, mariscos, algas y agar agar de Venezuela hacia Kazajistán, Kirguistán y Uzbekistán.
            </p>
            <div className="mt-8 grid gap-4 text-sm leading-6 text-slate-600 md:grid-cols-2">
              <p>
                Цель проекта: структурировать предварительную коммерческую, таможенную, логистическую и документарную оценку для выхода венесуэльских поставщиков на рынки Казахстана, Кыргызстана и Узбекистана.
              </p>
              <p>
                Objetivo: presentar una evaluación preliminar comercial, aduanera, logística y documental para proveedores venezolanos de productos marinos y derivados.
              </p>
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <div className="grid gap-4">
              {countries.map((country) => (
                <div key={country.id} className="rounded-lg bg-white p-5 shadow-soft">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-navy-900">{country.nameRu}</h3>
                      <p className="text-sm text-slate-500">{country.nameEs}</p>
                    </div>
                    <span className="text-2xl font-semibold text-teal-600">{country.opportunityScore}</span>
                  </div>
                  <div className="mt-4 h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-teal-500" style={{ width: `${country.opportunityScore}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <KpiCard icon={Globe2} labelRu="Казахстан" labelEs="Kazajistán" value="86" detail="High purchasing power, EAEU tariff predictability and premium retail potential." />
          <KpiCard icon={Anchor} labelRu="Кыргызстан" labelEs="Kirguistán" value="64" detail="Smaller demand base, but useful EAEU entry and regional distribution logic." />
          <KpiCard icon={BarChart3} labelRu="Узбекистан" labelEs="Uzbekistán" value="82" detail="Large population and national customs route with rising consumer demand." />
        </div>
      </div>
    </section>
  );
}
