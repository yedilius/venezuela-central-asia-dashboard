import { GlossaryCard } from '../components/GlossaryCard';
import { SectionHeader } from '../components/SectionHeader';
import { SourceCard } from '../components/SourceCard';
import { glossary, sources } from '../data/sources';

export function SourcesGlossary() {
  return (
    <section id="sources" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <SectionHeader
          eyebrow="Sources & glossary"
          titleRu="Источники и глоссарий"
          titleEs="Fuentes y glosario"
          descriptionRu="Список источников для последующей официальной верификации и рабочий словарь терминов."
          descriptionEs="Fuentes para verificación oficial posterior y glosario operativo de términos."
        />
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 text-lg font-semibold text-navy-900">Sources</h3>
            <div className="grid gap-3">
              {sources.map((source) => (
                <SourceCard key={source} source={source} />
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold text-navy-900">Glossary</h3>
            <div className="grid gap-3 md:grid-cols-2">
              {glossary.map(([term, translation]) => (
                <GlossaryCard key={term} term={term} translation={translation} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
