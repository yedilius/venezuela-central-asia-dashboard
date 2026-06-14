import type { CountryId } from './countries';

export type CustomsItem = {
  countryId: CountryId;
  rows: {
    topicRu: string;
    topicEs: string;
    detailRu: string;
    detailEs: string;
  }[];
};

export const customsRegimes: CustomsItem[] = [
  {
    countryId: 'kazakhstan',
    rows: [
      { topicRu: 'Статус', topicEs: 'Estatus', detailRu: 'Член ЕАЭС', detailEs: 'Miembro de la UEEA' },
      { topicRu: 'Номенклатура', topicEs: 'Nomenclatura', detailRu: 'Применяется ТН ВЭД ЕАЭС', detailEs: 'Se aplica la nomenclatura aduanera de la UEEA' },
      { topicRu: 'Тариф', topicEs: 'Arancel', detailRu: 'Применяется Единый таможенный тариф ЕАЭС', detailEs: 'Se aplica el arancel aduanero común de la UEEA' },
      { topicRu: 'Происхождение', topicEs: 'Origen', detailRu: 'Импорт из Венесуэлы рассматривается как импорт из третьей страны', detailEs: 'La importación desde Venezuela se considera importación de un tercer país' },
      { topicRu: 'Ставка', topicEs: 'Tasa', detailRu: 'Точная ставка требует 10-значный код ТН ВЭД', detailEs: 'La tasa exacta requiere el código aduanero de 10 dígitos' },
      { topicRu: 'Преференции', topicEs: 'Preferencias', detailRu: 'Нужно проверить тарифные преференции по стране происхождения', detailEs: 'Deben verificarse las preferencias arancelarias por país de origen' },
    ],
  },
  {
    countryId: 'kyrgyzstan',
    rows: [
      { topicRu: 'Статус', topicEs: 'Estatus', detailRu: 'Член ЕАЭС', detailEs: 'Miembro de la UEEA' },
      { topicRu: 'Номенклатура', topicEs: 'Nomenclatura', detailRu: 'Применяется ТН ВЭД ЕАЭС', detailEs: 'Se aplica la nomenclatura aduanera de la UEEA' },
      { topicRu: 'Тариф', topicEs: 'Arancel', detailRu: 'Применяется Единый таможенный тариф ЕАЭС', detailEs: 'Se aplica el arancel aduanero común de la UEEA' },
      { topicRu: 'Происхождение', topicEs: 'Origen', detailRu: 'Импорт из Венесуэлы рассматривается как импорт из третьей страны', detailEs: 'La importación desde Venezuela se considera importación de un tercer país' },
      { topicRu: 'Ставка', topicEs: 'Tasa', detailRu: 'Точная ставка требует 10-значный код ТН ВЭД', detailEs: 'La tasa exacta requiere el código aduanero de 10 dígitos' },
      { topicRu: 'Требования', topicEs: 'Requisitos', detailRu: 'Применяются общие технические, санитарные и ветеринарные требования ЕАЭС', detailEs: 'Se aplican requisitos técnicos, sanitarios y veterinarios comunes de la UEEA' },
    ],
  },
  {
    countryId: 'uzbekistan',
    rows: [
      { topicRu: 'Статус', topicEs: 'Estatus', detailRu: 'Не является членом ЕАЭС', detailEs: 'No es miembro de la UEEA' },
      { topicRu: 'Режим', topicEs: 'Régimen', detailRu: 'Применяется национальный таможенный режим', detailEs: 'Se aplica el régimen aduanero nacional' },
      { topicRu: 'Тариф', topicEs: 'Arancel', detailRu: 'Применяется национальный таможенный тариф', detailEs: 'Se aplica el arancel aduanero nacional' },
      { topicRu: 'ЕАЭС', topicEs: 'UEEA', detailRu: 'Требования ЕАЭС не применяются автоматически', detailEs: 'Los requisitos de la UEEA no se aplican automáticamente' },
      { topicRu: 'Ставка', topicEs: 'Tasa', detailRu: 'Точная ставка требует национальный код ТН ВЭД, описание товара и страну происхождения', detailEs: 'La tasa exacta requiere código nacional, descripción del producto y país de origen' },
      { topicRu: 'Правовая база', topicEs: 'Base legal', detailRu: 'Правовая база проверяется через национальные источники, включая LexUZ', detailEs: 'La base legal se verifica mediante fuentes nacionales, incluido LexUZ' },
    ],
  },
];

export const customsNote = {
  ru: 'Точные ставки пошлины не определяются только по 4-значному HS-коду. Для расчета требуется 10-значный код ТН ВЭД, описание товара, форма поставки, страна происхождения и режим ввоза.',
  es: 'Las tasas arancelarias exactas no se determinan únicamente por el código HS de 4 dígitos. Para el cálculo se requiere el código aduanero de 10 dígitos, descripción del producto, forma de suministro, país de origen y régimen de importación.',
};
