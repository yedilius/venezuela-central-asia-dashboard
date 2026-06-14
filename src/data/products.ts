export type ProductCategory = 'Marine focus 60%' | 'Other products 40%';

export type Product = {
  hsCode: string;
  nameRu: string;
  nameEs: string;
  category: ProductCategory;
  logistics: 'cold-chain' | 'easier';
  potential: number;
  complexity: number;
};

export const products: Product[] = [
  { hsCode: '0303', nameRu: 'Замороженная рыба', nameEs: 'Pescado congelado', category: 'Marine focus 60%', logistics: 'cold-chain', potential: 70, complexity: 78 },
  { hsCode: '0304', nameRu: 'Рыбное филе', nameEs: 'Filetes de pescado', category: 'Marine focus 60%', logistics: 'cold-chain', potential: 74, complexity: 82 },
  { hsCode: '0306', nameRu: 'Ракообразные', nameEs: 'Crustáceos', category: 'Marine focus 60%', logistics: 'cold-chain', potential: 68, complexity: 86 },
  { hsCode: '0307', nameRu: 'Моллюски', nameEs: 'Moluscos', category: 'Marine focus 60%', logistics: 'cold-chain', potential: 61, complexity: 84 },
  { hsCode: '1604', nameRu: 'Готовая или консервированная рыба', nameEs: 'Pescado preparado o en conserva', category: 'Marine focus 60%', logistics: 'easier', potential: 79, complexity: 38 },
  { hsCode: '1605', nameRu: 'Готовые или консервированные морепродукты', nameEs: 'Mariscos preparados o en conserva', category: 'Marine focus 60%', logistics: 'easier', potential: 77, complexity: 42 },
  { hsCode: '1212', nameRu: 'Водоросли и морские растения', nameEs: 'Algas y plantas marinas', category: 'Marine focus 60%', logistics: 'easier', potential: 73, complexity: 34 },
  { hsCode: '130231', nameRu: 'Агар-агар', nameEs: 'Agar agar', category: 'Marine focus 60%', logistics: 'easier', potential: 88, complexity: 31 },
  { hsCode: '1001', nameRu: 'Пшеница', nameEs: 'Trigo', category: 'Other products 40%', logistics: 'easier', potential: 45, complexity: 52 },
  { hsCode: '1101', nameRu: 'Мука', nameEs: 'Harina', category: 'Other products 40%', logistics: 'easier', potential: 42, complexity: 49 },
  { hsCode: '1902', nameRu: 'Макароны', nameEs: 'Pasta', category: 'Other products 40%', logistics: 'easier', potential: 51, complexity: 44 },
  { hsCode: '0713', nameRu: 'Бобовые', nameEs: 'Legumbres', category: 'Other products 40%', logistics: 'easier', potential: 54, complexity: 41 },
  { hsCode: '1512', nameRu: 'Масла', nameEs: 'Aceites', category: 'Other products 40%', logistics: 'easier', potential: 57, complexity: 47 },
  { hsCode: '1801', nameRu: 'Какао-бобы', nameEs: 'Cacao en grano', category: 'Other products 40%', logistics: 'easier', potential: 69, complexity: 36 },
  { hsCode: '1804', nameRu: 'Какао-масло', nameEs: 'Manteca de cacao', category: 'Other products 40%', logistics: 'easier', potential: 72, complexity: 39 },
  { hsCode: '1805', nameRu: 'Какао-порошок', nameEs: 'Cacao en polvo', category: 'Other products 40%', logistics: 'easier', potential: 68, complexity: 35 },
  { hsCode: '1806', nameRu: 'Шоколад', nameEs: 'Chocolate', category: 'Other products 40%', logistics: 'easier', potential: 63, complexity: 43 },
  { hsCode: '0901', nameRu: 'Кофе', nameEs: 'Café', category: 'Other products 40%', logistics: 'easier', potential: 66, complexity: 37 },
  { hsCode: '5205', nameRu: 'Хлопковая пряжа', nameEs: 'Hilados de algodón', category: 'Other products 40%', logistics: 'easier', potential: 39, complexity: 46 },
  { hsCode: '5208', nameRu: 'Хлопковые ткани', nameEs: 'Tejidos de algodón', category: 'Other products 40%', logistics: 'easier', potential: 41, complexity: 48 },
];
