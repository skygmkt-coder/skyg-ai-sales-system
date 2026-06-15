import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { LeadsTable } from "@/modules/leads/leads-table";
import { listTable } from "@/services/read";

export default async function LeadsPage() {
  const { data, error } = await listTable("leads");

  return (
    <AppShell>
      <PageHeader
        eyebrow="Pipeline"
        title="Leads"
        description="Gestiona responsables, estado y calificacion. El termino operativo es Prospecto calificado."
      />
      <LeadsTable rows={data} error={error} />
    </AppShell>
  );
}
