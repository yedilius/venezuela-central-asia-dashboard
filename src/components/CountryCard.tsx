import { BadgeCheck, Globe2 } from 'lucide-react';
import type { Country } from '../data/countries';

type CountryCardProps = {
  country: Country;
};

export function CountryCard({ country }: CountryCardProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-navy-900">{country.nameRu}</h3>
          <p className="text-sm text-slate-500">{country.nameEs}</p>
        </div>
        <div className={`rounded-full px-3 py-1 text-xs font-semibold ${country.eaeu ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
          {country.eaeu ? 'ЕАЭС / UEEA' : 'Не ЕАЭС / No UEEA'}
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-md bg-slate-50 p-3">
          <p className="text-slate-500">Capital</p>
          <p className="font-semibold text-navy-900">{country.capital}</p>
        </div>
        <div className="rounded-md bg-slate-50 p-3">
          <p className="text-slate-500">Population</p>
          <p className="font-semibold text-navy-900">{country.populationM}M</p>
        </div>
      </div>
      <div className="mt-5 flex gap-3 text-sm text-slate-600">
        {country.eaeu ? <BadgeCheck className="mt-0.5 text-emerald-600" size={18} /> : <Globe2 className="mt-0.5 text-teal-600" size={18} />}
        <p>{country.marketSignal}</p>
      </div>
    </div>
  );
}
