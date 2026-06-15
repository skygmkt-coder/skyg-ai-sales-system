import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { DashboardView } from "@/modules/dashboard/dashboard-view";
import { getDashboardResumen } from "@/services/read";

export default async function DashboardPage() {
  const { data, error } = await getDashboardResumen();

  return (
    <AppShell>
      <PageHeader
        eyebrow="Resumen comercial"
        title="Dashboard"
        description="Vista ejecutiva alimentada por dashboard_comercial_resumen."
      />
      <DashboardView summary={data} error={error} />
    </AppShell>
  );
}
