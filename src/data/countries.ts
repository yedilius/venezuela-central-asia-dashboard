export type CountryId = 'kazakhstan' | 'kyrgyzstan' | 'uzbekistan';

export type Country = {
  id: CountryId;
  nameRu: string;
  nameEs: string;
  capital: string;
  eaeu: boolean;
  populationM: number;
  marketSignal: string;
  opportunityScore: number;
  logisticsScore: number;
  kpis: {
    marineImportsIndex: number;
    premiumDemandIndex: number;
    customsReadiness: number;
  };
};

export const countries: Country[] = [
  {
    id: 'kazakhstan',
    nameRu: 'Казахстан',
    nameEs: 'Kazajistán',
    capital: 'Astana',
    eaeu: true,
    populationM: 20.3,
    marketSignal: 'Largest purchasing power and established EAEU customs framework.',
    opportunityScore: 86,
    logisticsScore: 62,
    kpis: { marineImportsIndex: 78, premiumDemandIndex: 84, customsReadiness: 76 },
  },
  {
    id: 'kyrgyzstan',
    nameRu: 'Кыргызстан',
    nameEs: 'Kirguistán',
    capital: 'Bishkek',
    eaeu: true,
    populationM: 7.2,
    marketSignal: 'Smaller market with EAEU entry route and regional distribution options.',
    opportunityScore: 64,
    logisticsScore: 58,
    kpis: { marineImportsIndex: 51, premiumDemandIndex: 56, customsReadiness: 72 },
  },
  {
    id: 'uzbekistan',
    nameRu: 'Узбекистан',
    nameEs: 'Uzbekistán',
    capital: 'Tashkent',
    eaeu: false,
    populationM: 37.1,
    marketSignal: 'Largest population, national customs regime and growing retail demand.',
    opportunityScore: 82,
    logisticsScore: 55,
    kpis: { marineImportsIndex: 68, premiumDemandIndex: 74, customsReadiness: 59 },
  },
];
