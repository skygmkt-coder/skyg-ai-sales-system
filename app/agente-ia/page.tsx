import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { AgentProfileEditor } from "@/modules/agent/agent-profile-editor";
import { getActiveAgentProfile } from "@/services/read";

export default async function AgenteIaPage() {
  const { data, error } = await getActiveAgentProfile();

  return (
    <AppShell>
      <PageHeader
        eyebrow="Configuracion IA"
        title="Agente IA"
        description="Define el perfil SDR, tono, objetivo e instrucciones. La base de conocimiento manual tiene prioridad sobre fuentes conectadas."
      />
      <AgentProfileEditor row={data} error={error} />
    </AppShell>
  );
}
