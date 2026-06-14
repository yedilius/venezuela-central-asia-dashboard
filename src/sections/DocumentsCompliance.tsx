import { DocumentCard } from '../components/DocumentCard';
import { SectionHeader } from '../components/SectionHeader';
import { documents } from '../data/documents';

export function DocumentsCompliance() {
  return (
    <section id="documents" className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <SectionHeader
          eyebrow="Documents & compliance"
          titleRu="Документы и требования"
          titleEs="Documentos y requisitos"
          descriptionRu="Базовый набор документов для предварительной подготовки экспортной поставки."
          descriptionEs="Conjunto base de documentos para preparar una operación de exportación."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {documents.map(([ru, es]) => (
            <DocumentCard key={ru} ru={ru} es={es} />
          ))}
        </div>
      </div>
    </section>
  );
}
