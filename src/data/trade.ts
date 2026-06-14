import type { CountryId } from './countries';

export type TradeRecord = {
  countryId: CountryId;
  year: number;
  exports: number;
  imports: number;
  marineImports: number;
};

export const tradeRecords: TradeRecord[] = [
  { countryId: 'kazakhstan', year: 2019, exports: 6.5, imports: 41.2, marineImports: 18.4 },
  { countryId: 'kazakhstan', year: 2020, exports: 5.7, imports: 38.1, marineImports: 17.2 },
  { countryId: 'kazakhstan', year: 2021, exports: 7.2, imports: 46.7, marineImports: 21.5 },
  { countryId: 'kazakhstan', year: 2022, exports: 8.1, imports: 53.4, marineImports: 24.8 },
  { countryId: 'kazakhstan', year: 2023, exports: 9.8, imports: 57.6, marineImports: 27.1 },
  { countryId: 'kazakhstan', year: 2024, exports: 10.4, imports: 62.8, marineImports: 30.4 },
  { countryId: 'kazakhstan', year: 2025, exports: 11.3, imports: 66.9, marineImports: 33.2 },
  { countryId: 'kyrgyzstan', year: 2019, exports: 2.2, imports: 12.8, marineImports: 4.1 },
  { countryId: 'kyrgyzstan', year: 2020, exports: 1.9, imports: 11.4, marineImports: 3.7 },
  { countryId: 'kyrgyzstan', year: 2021, exports: 2.5, imports: 14.2, marineImports: 4.8 },
  { countryId: 'kyrgyzstan', year: 2022, exports: 2.8, imports: 16.5, marineImports: 5.3 },
  { countryId: 'kyrgyzstan', year: 2023, exports: 3.1, imports: 17.7, marineImports: 6.1 },
  { countryId: 'kyrgyzstan', year: 2024, exports: 3.4, imports: 18.9, marineImports: 6.5 },
  { countryId: 'kyrgyzstan', year: 2025, exports: 3.8, imports: 20.1, marineImports: 7.2 },
  { countryId: 'uzbekistan', year: 2019, exports: 4.8, imports: 28.5, marineImports: 10.9 },
  { countryId: 'uzbekistan', year: 2020, exports: 4.2, imports: 27.1, marineImports: 10.4 },
  { countryId: 'uzbekistan', year: 2021, exports: 5.3, imports: 31.8, marineImports: 12.7 },
  { countryId: 'uzbekistan', year: 2022, exports: 5.9, imports: 36.2, marineImports: 15.1 },
  { countryId: 'uzbekistan', year: 2023, exports: 6.7, imports: 40.4, marineImports: 17.6 },
  { countryId: 'uzbekistan', year: 2024, exports: 7.4, imports: 44.9, marineImports: 19.8 },
  { countryId: 'uzbekistan', year: 2025, exports: 8.0, imports: 48.3, marineImports: 22.3 },
];

export type ProductTrade = {
  countryId: CountryId;
  hsCode: string;
  year: number;
  value: number;
  volume: number;
};

export const productTrade: ProductTrade[] = [
  { countryId: 'kazakhstan', hsCode: '0303', year: 2025, value: 7.6, volume: 2100 },
  { countryId: 'kazakhstan', hsCode: '0304', year: 2025, value: 6.8, volume: 1450 },
  { countryId: 'kazakhstan', hsCode: '0306', year: 2025, value: 4.7, volume: 620 },
  { countryId: 'kazakhstan', hsCode: '0307', year: 2025, value: 3.1, volume: 510 },
  { countryId: 'kazakhstan', hsCode: '1604', year: 2025, value: 5.9, volume: 1680 },
  { countryId: 'kazakhstan', hsCode: '1605', year: 2025, value: 3.8, volume: 730 },
  { countryId: 'kazakhstan', hsCode: '1212', year: 2025, value: 0, volume: 0 },
  { countryId: 'kazakhstan', hsCode: '130231', year: 2025, value: 1.3, volume: 130 },
  { countryId: 'kyrgyzstan', hsCode: '0303', year: 2025, value: 1.9, volume: 680 },
  { countryId: 'kyrgyzstan', hsCode: '0304', year: 2025, value: 1.4, volume: 350 },
  { countryId: 'kyrgyzstan', hsCode: '0306', year: 2025, value: 0.7, volume: 110 },
  { countryId: 'kyrgyzstan', hsCode: '0307', year: 2025, value: 0.5, volume: 90 },
  { countryId: 'kyrgyzstan', hsCode: '1604', year: 2025, value: 1.6, volume: 520 },
  { countryId: 'kyrgyzstan', hsCode: '1605', year: 2025, value: 0.8, volume: 180 },
  { countryId: 'kyrgyzstan', hsCode: '1212', year: 2025, value: 0, volume: 0 },
  { countryId: 'kyrgyzstan', hsCode: '130231', year: 2025, value: 0.3, volume: 32 },
  { countryId: 'uzbekistan', hsCode: '0303', year: 2025, value: 5.3, volume: 1740 },
  { countryId: 'uzbekistan', hsCode: '0304', year: 2025, value: 4.1, volume: 940 },
  { countryId: 'uzbekistan', hsCode: '0306', year: 2025, value: 2.6, volume: 340 },
  { countryId: 'uzbekistan', hsCode: '0307', year: 2025, value: 1.9, volume: 260 },
  { countryId: 'uzbekistan', hsCode: '1604', year: 2025, value: 3.7, volume: 1120 },
  { countryId: 'uzbekistan', hsCode: '1605', year: 2025, value: 2.3, volume: 420 },
  { countryId: 'uzbekistan', hsCode: '1212', year: 2025, value: 0, volume: 0 },
  { countryId: 'uzbekistan', hsCode: '130231', year: 2025, value: 0.9, volume: 92 },
];

export const supplierRanking = [
  { supplier: 'Russia', kazakhstan: 82, kyrgyzstan: 64, uzbekistan: 42 },
  { supplier: 'Norway', kazakhstan: 66, kyrgyzstan: 18, uzbekistan: 31 },
  { supplier: 'China', kazakhstan: 54, kyrgyzstan: 48, uzbekistan: 57 },
  { supplier: 'Türkiye', kazakhstan: 37, kyrgyzstan: 29, uzbekistan: 44 },
  { supplier: 'Chile', kazakhstan: 24, kyrgyzstan: 9, uzbekistan: 17 },
  { supplier: 'Venezuela opportunity', kazakhstan: 41, kyrgyzstan: 27, uzbekistan: 38 },
];
