import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { ThreadDetail } from "@/modules/inbox/thread-detail";
import { getThreadMessages } from "@/services/read";

export default async function ThreadPage({
  params,
}: {
  params: Promise<{ threadId: string }>;
}) {
  const { threadId } = await params;
  const { data, error } = await getThreadMessages(threadId);

  return (
    <AppShell>
      <PageHeader
        eyebrow="Thread"
        title={`Conversacion ${threadId}`}
        description="Detalle alimentado por inbox_mensajes_thread."
      />
      <ThreadDetail messages={data} error={error} />
    </AppShell>
  );
}
