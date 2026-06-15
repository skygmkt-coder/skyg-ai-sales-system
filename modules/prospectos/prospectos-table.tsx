import { DataTable } from "@/components/data-table";
import { Notice } from "@/components/notice";
import type { TableRow } from "@/types/database";

const columns = [
  "nombre",
  "empresa",
  "estado",
  "aprobado_admin",
  "fuente",
  "created_at",
];

export function ProspectosTable({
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
        emptyLabel="No hay prospectos AI disponibles."
      />
    </>
  );
}
