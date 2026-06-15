import { EditorCard } from "@/components/editor-card";
import { Notice } from "@/components/notice";
import type { TableRow } from "@/types/database";

export function AgentProfileEditor({
  rows,
  error,
}: {
  rows: TableRow[];
  error: string | null;
}) {
  return (
    <>
      <Notice message={error} />
      <EditorCard
        title="Perfil del agente IA"
        table="ai_agent_profiles"
        path="/agente-ia"
        initialRow={rows[0]}
        fields={[
          { name: "nombre", label: "Nombre" },
          { name: "tono", label: "Tono" },
          { name: "objetivo", label: "Objetivo", type: "textarea" },
          { name: "instrucciones", label: "Instrucciones", type: "textarea" },
        ]}
      />
    </>
  );
}
