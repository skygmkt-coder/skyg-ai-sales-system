import { DataTable } from "@/components/data-table";
import { Notice } from "@/components/notice";
import type { TableRow } from "@/types/database";

const columns = [
  { key: "nombre_completo", label: "Nombre", fallbackKeys: ["nombre"] },
  { key: "negocio", label: "Negocio", fallbackKeys: ["empresa"] },
  "estado",
  { key: "aprobado_admin", label: "Aprobado admin" },
  { key: "origen", label: "Fuente", fallbackKeys: ["fuente"] },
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
