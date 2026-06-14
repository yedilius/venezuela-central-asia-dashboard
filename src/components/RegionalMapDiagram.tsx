import { useState } from 'react';
import { Anchor, Info, MapPin } from 'lucide-react';
import { countries, type CountryId } from '../data/countries';
import { regionalTradeFacts } from '../data/interactiveAnalytics';

type RegionalMapDiagramProps = {
  selectedCountry: CountryId;
  onCountrySelect: (country: CountryId) => void;
};

const points: Record<CountryId | 'venezuela', { x: number; y: number }> = {
  venezuela: { x: 16, y: 55 },
  kazakhstan: { x: 70, y: 34 },
  kyrgyzstan: { x: 76, y: 55 },
  uzbekistan: { x: 68, y: 67 },
};

export function RegionalMapDiagram({ selectedCountry, onCountrySelect }: RegionalMapDiagramProps) {
  const [hoveredCountry, setHoveredCountry] = useState<CountryId | null>(null);
  const tooltipCountry = hoveredCountry ?? selectedCountry;
  const fact = regionalTradeFacts[tooltipCountry];

  return (
    <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-slate-50 p-4">
        <svg viewBox="0 0 100 74" className="h-[410px] w-full" role="img" aria-label="Venezuela to Central Asia route diagram">
          <defs>
            <marker id="arrow" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto" markerUnits="strokeWidth">
              <path d="M0,0 L0,6 L8,3 z" fill="#0d9488" />
            </marker>
            <linearGradient id="sea" x1="0" x2="1">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="100%" stopColor="#f0fdfa" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="100" height="74" rx="4" fill="url(#sea)" />
          <path d="M4 62 C18 49 28 52 39 41 C52 28 63 24 82 17" fill="none" stroke="#94a3b8" strokeDasharray="2 2" strokeWidth="0.55" />
          <path d="M20 53 C34 48 48 43 66 35" fill="none" stroke="#0d9488" strokeWidth="1.3" markerEnd="url(#arrow)" />
          <path d="M20 55 C39 55 55 56 73 55" fill="none" stroke="#0d9488" strokeWidth="1.3" markerEnd="url(#arrow)" />
          <path d="M20 57 C38 62 50 66 65 66" fill="none" stroke="#0d9488" strokeWidth="1.3" markerEnd="url(#arrow)" />
          <MapNode type="origin" x={points.venezuela.x} y={points.venezuela.y} title="Venezuela" subtitle="Origen / Происхождение" active />
          {countries.map((country) => (
            <MapCountryNode
              key={country.id}
              countryId={country.id}
              x={points[country.id].x}
              y={points[country.id].y}
              title={regionalTradeFacts[country.id].labelRu}
              subtitle={regionalTradeFacts[country.id].statusEs}
              active={selectedCountry === country.id}
              onClick={() => onCountrySelect(country.id)}
              onMouseEnter={() => setHoveredCountry(country.id)}
              onMouseLeave={() => setHoveredCountry(null)}
            />
          ))}
        </svg>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-600">Country tooltip</p>
            <h4 className="mt-2 text-xl font-semibold text-navy-900">{fact.labelRu}</h4>
            <p className="text-sm text-slate-500">{fact.labelEs}</p>
          </div>
          <Info className="text-teal-600" size={22} />
        </div>
        <div className="mt-5 grid gap-3">
          <FactRow label="Period" value={fact.period} />
          <FactRow label="Turnover" value={fact.turnover} />
          <FactRow label="Export" value={fact.exportValue} />
          <FactRow label="Import" value={fact.importValue} />
          {fact.balance && <FactRow label="Balance" value={fact.balance} />}
          {fact.importGrowth && <FactRow label="Import growth" value={fact.importGrowth} />}
          <FactRow label="Status" value={`${fact.statusEs} / ${fact.statusRu}`} />
          <FactRow label="Role" value={`${fact.roleEs} / ${fact.roleRu}`} />
        </div>
      </div>
    </div>
  );
}

function MapNode({ x, y, title, subtitle, active, type }: { x: number; y: number; title: string; subtitle: string; active: boolean; type: 'origin' }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="4.2" fill={active ? '#071d35' : '#14b8a6'} />
      <foreignObject x="-12" y="-28" width="36" height="24">
        <div className="flex justify-center text-navy-900">
          {type === 'origin' ? <Anchor size={17} /> : <MapPin size={17} />}
        </div>
      </foreignObject>
      <text x="-8" y="10" fontSize="3.2" fontWeight="700" fill="#071d35">{title}</text>
      <text x="-8" y="15" fontSize="2.4" fill="#475569">{subtitle}</text>
    </g>
  );
}

function MapCountryNode({
  x,
  y,
  title,
  subtitle,
  active,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: {
  countryId: CountryId;
  x: number;
  y: number;
  title: string;
  subtitle: string;
  active: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  return (
    <g className="cursor-pointer" transform={`translate(${x} ${y})`} onClick={onClick} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      <rect x="-9" y="-8" width="29" height="17" rx="3" fill={active ? '#071d35' : '#ffffff'} stroke={active ? '#071d35' : '#14b8a6'} strokeWidth="0.8" />
      <circle cx="-5.5" cy="-3.2" r="2.4" fill={active ? '#14b8a6' : '#0d9488'} />
      <text x="-1" y="-2" fontSize="2.8" fontWeight="700" fill={active ? '#ffffff' : '#071d35'}>{title}</text>
      <text x="-1" y="3.2" fontSize="2.2" fill={active ? '#cbd5e1' : '#475569'}>{subtitle}</text>
    </g>
  );
}

function FactRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-slate-50 p-3">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-navy-900">{value}</p>
    </div>
  );
}
