import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { ProspectosTable } from "@/modules/prospectos/prospectos-table";
import { listTable } from "@/services/read";

export default async function ProspectosAiPage() {
  const { data, error } = await listTable("prospectos_ai");

  return (
    <AppShell>
      <PageHeader
        eyebrow="Prospeccion"
        title="Prospectos AI"
        description="La IA puede investigar y preparar prospectos, pero no debe contactarlos sin aprobacion admin."
      />
      <ProspectosTable rows={data} error={error} />
    </AppShell>
  );
}
