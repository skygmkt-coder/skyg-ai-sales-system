import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { AgendaCalendar } from "@/modules/agenda/agenda-calendar";
import { getAgendaEvents } from "@/services/read";

export default async function AgendaAiPage() {
  const { data, error } = await getAgendaEvents();

  return (
    <AppShell>
      <PageHeader
        eyebrow="Scheduling"
        title="Agenda AI"
        description="Intentos y agendamientos realizados por la IA, listos para futura sincronizacion con Google Calendar."
      />
      <AgendaCalendar rows={data} error={error} />
    </AppShell>
  );
}
