import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { InboxView } from "@/modules/inbox/inbox-view";
import { listView } from "@/services/read";

export default async function InboxPage() {
  const { data, error } = await listView("inbox_threads");

  return (
    <AppShell>
      <PageHeader
        eyebrow="Conversaciones"
        title="Shared Inbox"
        description="Threads comerciales compartidos para que IA y equipo humano trabajen con el mismo contexto."
      />
      <InboxView threads={data} error={error} />
    </AppShell>
  );
}
