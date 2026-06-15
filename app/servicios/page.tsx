import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { ServicesEditor } from "@/modules/services/services-editor";
import { listTable } from "@/services/read";

export default async function ServiciosPage() {
  const { data, error } = await listTable("servicios_empresa");

  return (
    <AppShell>
      <PageHeader
        eyebrow="Oferta"
        title="Servicios"
        description="Servicios editables que la IA puede usar para educar y calificar prospectos."
      />
      <ServicesEditor rows={data} error={error} />
    </AppShell>
  );
}
