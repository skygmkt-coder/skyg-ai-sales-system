import { DataTable } from "@/components/data-table";
import { Notice } from "@/components/notice";
import type { TableRow } from "@/types/database";

const columns = [
  { key: "nombre_completo", label: "Nombre", fallbackKeys: ["nombre"] },
  { key: "negocio", label: "Negocio", fallbackKeys: ["empresa"] },
  "estado",
  { key: "calificacion", label: "Calificacion", fallbackKeys: ["score_ai"] },
  { key: "responsable", label: "Responsable", fallbackKeys: ["responsable_id"] },
  "created_at",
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
      <DataTable rows={rows} columns={columns} emptyLabel="No hay leads registrados." />
    </>
  );
}
