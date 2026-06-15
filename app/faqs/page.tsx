import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { FaqsEditor } from "@/modules/faqs/faqs-editor";
import { listTable } from "@/services/read";

export default async function FaqsPage() {
  const { data, error } = await listTable("faqs_empresa");

  return (
    <AppShell>
      <PageHeader
        eyebrow="Conocimiento manual"
        title="FAQs"
        description="Preguntas frecuentes editables. Se consideran fuente primaria antes de landing, tienda, booking, academy o documentos."
      />
      <FaqsEditor rows={data} error={error} />
    </AppShell>
  );
}
