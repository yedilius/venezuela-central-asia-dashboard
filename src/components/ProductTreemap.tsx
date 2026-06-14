import { ResponsiveContainer, Tooltip, Treemap } from 'recharts';
import { products, type ProductCategory } from '../data/products';

type ProductTreemapProps = {
  selectedCategory: ProductCategory | 'all';
  selectedHsCode: string;
  onCategorySelect: (category: ProductCategory) => void;
  onHsCodeSelect: (hsCode: string) => void;
};

type TreemapNode = {
  name: string;
  nameRu: string;
  nameEs: string;
  size: number;
  fill: string;
  category?: ProductCategory;
  hsCode?: string;
  children?: TreemapNode[];
};

const groupColors: Record<ProductCategory, string> = {
  'Marine focus 60%': '#14b8a6',
  'Other products 40%': '#0d3156',
};

const accentColors = ['#14b8a6', '#10b981', '#0891b2', '#38bdf8', '#0f766e', '#22c55e', '#1d4ed8', '#64748b', '#84cc16', '#059669', '#475569', '#0d9488'];

export function ProductTreemap({ selectedCategory, selectedHsCode, onCategorySelect, onHsCodeSelect }: ProductTreemapProps) {
  const data: TreemapNode[] = (['Marine focus 60%', 'Other products 40%'] as ProductCategory[]).map((category) => {
    const groupProducts = products.filter((product) => product.category === category);
    return {
      name: category === 'Marine focus 60%' ? 'Marine products / Морская продукция' : 'Other products / Прочие товары',
      nameRu: category === 'Marine focus 60%' ? 'Морская продукция' : 'Прочие товары',
      nameEs: category === 'Marine focus 60%' ? 'Marine products' : 'Other products',
      size: category === 'Marine focus 60%' ? 60 : 40,
      fill: groupColors[category],
      category,
      children: groupProducts.map((product, index) => ({
        name: `${product.hsCode} ${product.nameRu}`,
        nameRu: `${product.hsCode} ${product.nameRu}`,
        nameEs: product.nameEs,
        size: product.potential,
        fill: accentColors[index % accentColors.length],
        category,
        hsCode: product.hsCode,
      })),
    };
  });

  return (
    <div className="h-[420px]">
      <ResponsiveContainer width="100%" height="100%">
        <Treemap
          data={data}
          dataKey="size"
          nameKey="name"
          stroke="#ffffff"
          fill="#14b8a6"
          animationDuration={250}
          content={(props: unknown) => (
            <TreemapContent
              {...(props as Record<string, unknown>)}
              selectedCategory={selectedCategory}
              selectedHsCode={selectedHsCode}
              onCategorySelect={onCategorySelect}
              onHsCodeSelect={onHsCodeSelect}
            />
          )}
        >
          <Tooltip
            formatter={(value, _name, item) => {
              const payload = item.payload as TreemapNode;
              return [`${Number(value ?? 0)}`, payload.nameEs];
            }}
          />
        </Treemap>
      </ResponsiveContainer>
    </div>
  );
}

function TreemapContent(props: Record<string, unknown> & ProductTreemapProps) {
  const x = Number(props.x ?? 0);
  const y = Number(props.y ?? 0);
  const width = Number(props.width ?? 0);
  const height = Number(props.height ?? 0);
  const depth = Number(props.depth ?? 0);
  const name = String(props.name ?? '');
  const hsCode = props.hsCode as string | undefined;
  const category = props.category as ProductCategory | undefined;
  const fill = String(props.fill ?? (category ? groupColors[category] : '#14b8a6'));
  const isSelected = hsCode ? props.selectedHsCode === hsCode : category ? props.selectedCategory === category : false;
  const label = hsCode ? name.replace(/^(\S+)\s+/, '') : name;

  if (width < 8 || height < 8) return null;

  return (
    <g
      className="cursor-pointer"
      onClick={() => {
        if (hsCode) props.onHsCodeSelect(hsCode);
        else if (category) props.onCategorySelect(category);
      }}
    >
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={depth === 1 ? fill : depth === 2 ? fill : '#f8fafc'}
        opacity={isSelected || props.selectedHsCode === 'all' ? 1 : 0.62}
        stroke={isSelected ? '#071d35' : '#ffffff'}
        strokeWidth={isSelected ? 3 : 2}
        rx={6}
      />
      {width > 72 && height > 44 && (
        <foreignObject x={x + 8} y={y + 8} width={Math.max(width - 16, 20)} height={Math.min(height - 16, 78)}>
          <div className="max-h-full overflow-hidden rounded-md bg-white/90 px-2 py-1.5 text-navy-900 shadow-sm">
            {hsCode && <div className="text-[13px] font-bold leading-4">HS {hsCode}</div>}
            <div className="mt-0.5 break-words text-[11px] font-semibold leading-4">
              {label.length > 46 ? `${label.slice(0, 43)}...` : label}
            </div>
          </div>
        </foreignObject>
      )}
    </g>
  );
}
