import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { CustomsTable } from '../components/CustomsTable';
import { FilterPanel } from '../components/FilterPanel';
import { SectionHeader } from '../components/SectionHeader';
import { countries, type CountryId } from '../data/countries';
import { customsNote } from '../data/customs';

export function CustomsRegime() {
  const [countryId, setCountryId] = useState<CountryId>('kazakhstan');

  return (
    <section id="customs" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <SectionHeader eyebrow="Customs regime" titleRu="Таможенный режим" titleEs="Régimen aduanero" />
        <FilterPanel
          filters={[
            {
              labelRu: 'Страна',
              labelEs: 'País',
              value: countryId,
              options: countries.map((country) => ({ value: country.id, label: `${country.nameRu} / ${country.nameEs}` })),
              onChange: (value) => setCountryId(value as CountryId),
            },
          ]}
        />
        <CustomsTable selectedCountry={countryId} />
        <div className="mt-5 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900">
          <AlertTriangle className="mt-1 shrink-0" size={20} />
          <div>
            <p className="font-semibold">Important note</p>
            <p>{customsNote.ru}</p>
            <p>{customsNote.es}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
