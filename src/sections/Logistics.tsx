import { Plane, Ship, Truck } from 'lucide-react';
import { ChartCard } from '../components/ChartCard';
import { LogisticsRoute } from '../components/LogisticsRoute';
import { SectionHeader } from '../components/SectionHeader';
import { logisticsOptions } from '../data/logistics';

const icons = [Ship, Truck, Plane];

export function Logistics() {
  return (
    <section id="logistics" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <SectionHeader
          eyebrow="Logistics"
          titleRu="Логистика"
          titleEs="Logística"
          descriptionRu="Маршрутная логика строится вокруг контейнерной, мультимодальной и авиационной доставки для образцов."
          descriptionEs="La lógica de ruta combina transporte contenerizado, multimodal y aéreo para muestras."
        />
        <LogisticsRoute />
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {logisticsOptions.map((option, index) => {
            const Icon = icons[index];
            return (
              <div key={option.titleRu} className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
                <Icon className="text-teal-600" size={24} />
                <h3 className="mt-4 font-semibold text-navy-900">{option.titleRu}</h3>
                <p className="text-sm text-slate-500">{option.titleEs}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{option.detailRu}</p>
                <p className="text-sm leading-6 text-slate-500">{option.detailEs}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <ChartCard titleRu="Cold chain" titleEs="Cadena de frío">
            <div className="flex flex-wrap gap-3">
              {['0303', '0304', '0306', '0307'].map((code) => (
                <span key={code} className="rounded-full bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700">HS {code}</span>
              ))}
            </div>
          </ChartCard>
          <ChartCard titleRu="Easier logistics" titleEs="Logística más simple">
            <div className="flex flex-wrap gap-3">
              {['1604', '1605', '1212', '130231'].map((code) => (
                <span key={code} className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">HS {code}</span>
              ))}
            </div>
          </ChartCard>
        </div>
      </div>
    </section>
  );
}
