import { DataTable } from "@/components/data-table";
import { EditorCard } from "@/components/editor-card";
import { Notice } from "@/components/notice";
import type { TableRow } from "@/types/database";

export function FaqsEditor({
  rows,
  error,
}: {
  rows: TableRow[];
  error: string | null;
}) {
  return (
    <div className="grid gap-6">
      <Notice message={error} />
      <EditorCard
        title="Nueva FAQ"
        table="faqs_empresa"
        path="/faqs"
        fields={[
          { name: "pregunta", label: "Pregunta", type: "textarea" },
          { name: "respuesta", label: "Respuesta", type: "textarea" },
          { name: "categoria", label: "Categoria" },
        ]}
      />
      <DataTable
        rows={rows}
        columns={["pregunta", "respuesta", "categoria", "created_at"]}
        emptyLabel="No hay FAQs configuradas."
      />
    </div>
  );
}
