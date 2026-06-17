import { DataTable } from "@/components/data-table";
import { Notice } from "@/components/notice";
import type { TableRow } from "@/types/database";

const columns = [
  "nombre_completo",
  "negocio",
  "temperatura_lead",
  "ai_lead_score",
  "ai_interes_detectado",
  "ai_requiere_humano",
  "estatus_lead",
  "pipeline_stage",
  { key: "responsable", label: "Responsable" },
];

export function LeadsTable({
  rows,
  error,
}: {
  rows: TableRow[];
  error: string | null;
}) {
  return (
    <>
      <Notice message={error} />
      <DataTable
        rows={rows}
        columns={columns}
        emptyLabel="No hay leads visibles para la llave anon actual."
      />
    </>
  );
}
