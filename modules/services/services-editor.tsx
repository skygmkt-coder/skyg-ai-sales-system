import { DataTable } from "@/components/data-table";
import { EditorCard } from "@/components/editor-card";
import { Notice } from "@/components/notice";
import type { TableRow } from "@/types/database";

export function ServicesEditor({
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
        title="Nuevo servicio"
        table="servicios_empresa"
        path="/servicios"
        fields={[
          { name: "nombre", label: "Nombre" },
          { name: "categoria", label: "Categoria" },
          { name: "descripcion", label: "Descripcion", type: "textarea" },
          { name: "precio_referencia", label: "Precio de referencia" },
        ]}
      />
      <DataTable
        rows={rows}
        columns={[
          { key: "nombre", label: "Nombre", fallbackKeys: ["titulo"] },
          "categoria",
          "descripcion",
          { key: "precio_referencia", label: "Precio de referencia", fallbackKeys: ["precio"] },
          "created_at",
        ]}
        emptyLabel="No hay servicios configurados."
      />
    </div>
  );
}
