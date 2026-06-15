import { AppShell } from "@/components/app-shell";
import { DataTable } from "@/components/data-table";
import { Notice } from "@/components/notice";
import { PageHeader } from "@/components/page-header";
import { listTable } from "@/services/read";

export default async function AgendaAiPage() {
  const { data, error } = await listTable("agendamientos_ai");

  return (
    <AppShell>
      <PageHeader
        eyebrow="Scheduling"
        title="Agenda AI"
        description="Intentos y agendamientos realizados por la IA, listos para futura sincronizacion con Google Calendar."
      />
      <Notice message={error} />
      <DataTable
        rows={data}
        columns={["prospecto_id", "lead_id", "fecha", "estado", "created_at"]}
        emptyLabel="No hay agendamientos."
      />
    </AppShell>
  );
}
