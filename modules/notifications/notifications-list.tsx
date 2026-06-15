import { DataTable } from "@/components/data-table";
import { Notice } from "@/components/notice";
import type { TableRow } from "@/types/database";

export function NotificationsList({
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
        columns={[
          { key: "titulo", label: "Titulo", fallbackKeys: ["asunto"] },
          "mensaje",
          "tipo",
          { key: "leida", label: "Leida", fallbackKeys: ["leido"] },
          "created_at",
        ]}
        emptyLabel="No hay notificaciones."
      />
    </>
  );
}
