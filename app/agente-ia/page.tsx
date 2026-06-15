import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { AgentProfileEditor } from "@/modules/agent/agent-profile-editor";
import { listTable } from "@/services/read";

export default async function AgenteIaPage() {
  const { data, error } = await listTable("ai_agent_profiles", 1);

  return (
    <AppShell>
      <PageHeader
        eyebrow="Configuracion IA"
        title="Agente IA"
        description="Define el perfil SDR, tono, objetivo e instrucciones. La base de conocimiento manual tiene prioridad sobre fuentes conectadas."
      />
      <AgentProfileEditor rows={data} error={error} />
    </AppShell>
  );
}
