import { Anchor, BarChart3, BookOpen, Boxes, FileCheck2, Globe2, Map, MousePointer2, Route, Scale } from 'lucide-react';
import { CountryComparison } from './sections/CountryComparison';
import { CustomsRegime } from './sections/CustomsRegime';
import { DocumentsCompliance } from './sections/DocumentsCompliance';
import { Logistics } from './sections/Logistics';
import { MarineDashboard } from './sections/MarineDashboard';
import { Overview } from './sections/Overview';
import { ProductExplorer } from './sections/ProductExplorer';
import { SourcesGlossary } from './sections/SourcesGlossary';
import { Viability } from './sections/Viability';
import { InteractiveAnalytics } from './sections/InteractiveAnalytics';

const navItems = [
  { href: '#overview', label: 'Обзор', es: 'Resumen', icon: Globe2 },
  { href: '#comparison', label: 'Страны', es: 'Países', icon: BarChart3 },
  { href: '#products', label: 'Товары', es: 'Productos', icon: Boxes },
  { href: '#marine', label: 'Море', es: 'Marino', icon: Anchor },
  { href: '#interactive', label: 'Интерактив', es: 'Analítica', icon: MousePointer2 },
  { href: '#customs', label: 'Таможня', es: 'Aduana', icon: Scale },
  { href: '#documents', label: 'Документы', es: 'Documentos', icon: FileCheck2 },
  { href: '#logistics', label: 'Логистика', es: 'Logística', icon: Route },
  { href: '#viability', label: 'Матрица', es: 'Matriz', icon: Map },
  { href: '#sources', label: 'Источники', es: 'Fuentes', icon: BookOpen },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-navy-900">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-6 py-4 lg:px-8">
          <a href="#overview" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-white">
              <Anchor size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold text-navy-900">Venezuela x Central Asia</p>
              <p className="text-xs text-slate-500">Seafood export potential</p>
            </div>
          </a>
          <nav className="hidden items-center gap-1 xl:flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a key={item.href} href={item.href} className="group rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-navy-900">
                  <span className="flex items-center gap-2">
                    <Icon size={16} className="text-teal-600" />
                    {item.label}
                  </span>
                  <span className="block pl-6 text-[11px] text-slate-400">{item.es}</span>
                </a>
              );
            })}
          </nav>
        </div>
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 pb-3 xl:hidden">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600">
              {item.label}
            </a>
          ))}
        </div>
      </header>

      <main>
        <Overview />
        <CountryComparison />
        <ProductExplorer />
        <MarineDashboard />
        <InteractiveAnalytics />
        <CustomsRegime />
        <DocumentsCompliance />
        <Logistics />
        <Viability />
        <SourcesGlossary />
      </main>

      <footer className="border-t border-slate-200 bg-navy-900">
        <div className="mx-auto max-w-7xl px-6 py-8 text-sm text-slate-300 lg:px-8">
          <p>Preliminary analytical dashboard. Static React + TypeScript + Vite project. No backend, no database, no paid services.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
