import type { CountryId } from '../data/countries';
import { countries } from '../data/countries';
import { customsRegimes } from '../data/customs';

type CustomsTableProps = {
  selectedCountry: CountryId;
};

export function CustomsTable({ selectedCountry }: CustomsTableProps) {
  const country = countries.find((item) => item.id === selectedCountry);
  const regime = customsRegimes.find((item) => item.countryId === selectedCountry);

  if (!country || !regime) return null;

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft">
      <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
        <h3 className="font-semibold text-navy-900">{country.nameRu}</h3>
        <p className="text-sm text-slate-500">{country.nameEs}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-white text-xs uppercase tracking-[0.14em] text-slate-500">
            <tr>
              <th className="px-5 py-3">Тема / Tema</th>
              <th className="px-5 py-3">Описание / Descripción</th>
            </tr>
          </thead>
          <tbody>
            {regime.rows.map((row) => (
              <tr key={row.topicRu} className="border-t border-slate-100">
                <td className="px-5 py-4 font-semibold text-navy-900">
                  {row.topicRu}
                  <span className="block text-xs font-normal text-slate-500">{row.topicEs}</span>
                </td>
                <td className="px-5 py-4 text-slate-600">
                  {row.detailRu}
                  <span className="block text-xs text-slate-500">{row.detailEs}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
