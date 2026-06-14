import { SectionHeader } from '../components/SectionHeader';
import { ViabilityMatrix } from '../components/ViabilityMatrix';
import { products } from '../data/products';

export function Viability() {
  return (
    <section id="viability" className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <SectionHeader
          eyebrow="Viability matrix"
          titleRu="Матрица реалистичности"
          titleEs="Matriz de viabilidad"
          descriptionRu="2×2 матрица показывает связь между рыночным потенциалом и логистической сложностью."
          descriptionEs="La matriz 2×2 muestra la relación entre potencial de mercado y complejidad logística."
        />
        <ViabilityMatrix products={products} />
      </div>
    </section>
  );
}
