import type { CountryId } from './countries';
import type { ProductCategory } from './products';

export type InteractiveFilters = {
  selectedCountry: CountryId;
  selectedCategory: ProductCategory | 'all';
  selectedHsCode: string;
  selectedYear: number;
};

export const categoryBreakdown = [
  {
    key: 'Marine focus 60%',
    nameRu: 'Морская продукция',
    nameEs: 'Productos marinos',
    value: 60,
    color: '#14b8a6',
  },
  {
    key: 'Other products 40%',
    nameRu: 'Прочие товары',
    nameEs: 'Otros productos',
    value: 40,
    color: '#0d3156',
  },
] as const;

export const regionalTradeFacts: Record<
  CountryId,
  {
    labelRu: string;
    labelEs: string;
    period: string;
    turnover: string;
    exportValue: string;
    importValue: string;
    balance?: string;
    importGrowth?: string;
    statusRu: string;
    statusEs: string;
    roleRu: string;
    roleEs: string;
  }
> = {
  kazakhstan: {
    labelRu: 'Казахстан',
    labelEs: 'Kazakhstan',
    period: '2024',
    turnover: '128 802,6 million USD',
    exportValue: '71 135,7 million USD',
    importValue: '57 666,9 million USD',
    statusRu: 'Член ЕАЭС',
    statusEs: 'EAEU member',
    roleRu: 'Главная точка входа',
    roleEs: 'Main entry point',
  },
  kyrgyzstan: {
    labelRu: 'Кыргызстан',
    labelEs: 'Kyrgyzstan',
    period: '2024',
    turnover: '16 041,7 million USD',
    exportValue: '3 827,7 million USD',
    importValue: '12 214,0 million USD',
    balance: '-8 386,3 million USD',
    statusRu: 'Член ЕАЭС',
    statusEs: 'EAEU member',
    roleRu: 'Импортозависимый рынок ЕАЭС',
    roleEs: 'Import-dependent EAEU market',
  },
  uzbekistan: {
    labelRu: 'Узбекистан',
    labelEs: 'Uzbekistan',
    period: 'Jan-Mar 2026',
    turnover: '18 023,0 million USD',
    exportValue: '5 809,2 million USD',
    importValue: '12 213,8 million USD',
    importGrowth: '+30,8%',
    statusRu: 'Вне ЕАЭС',
    statusEs: 'outside EAEU',
    roleRu: 'Отдельный рынок вне ЕАЭС',
    roleEs: 'Separate market outside EAEU',
  },
};
