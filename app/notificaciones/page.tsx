import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { NotificationsList } from "@/modules/notifications/notifications-list";
import { listTable } from "@/services/read";

export default async function NotificacionesPage() {
  const { data, error } = await listTable("notificaciones");

  return (
    <AppShell>
      <PageHeader
        eyebrow="Alertas"
        title="Notificaciones"
        description="Eventos comerciales, escalamiento humano, aprobaciones pendientes y actividad de IA."
      />
      <NotificationsList rows={data} error={error} />
    </AppShell>
  );
}
