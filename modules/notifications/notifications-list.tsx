import { Notice } from "@/components/notice";
import { markNotificationRead } from "@/services/actions";
import type { TableRow } from "@/types/database";

const columns = ["titulo", "mensaje", "tipo", "canal", "leida", "enviada"];

function formatValue(value: unknown) {
  if (value === null || value === undefined || value === "") {
    return "-";
  }

  if (typeof value === "boolean") {
    return value ? "Si" : "No";
  }

  return String(value);
}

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
      {rows.length === 0 ? (
        <div className="rounded-md border border-dashed border-[var(--line)] bg-white p-8 text-center text-sm text-[var(--muted)]">
          No hay notificaciones visibles para la llave anon actual.
        </div>
      ) : (
        <div className="overflow-hidden rounded-md border border-[var(--line)] bg-white">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[var(--line)] text-sm">
              <thead className="bg-slate-50">
                <tr>
                  {columns.map((column) => (
                    <th
                      key={column}
                      className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500"
                    >
                      {column.replaceAll("_", " ")}
                    </th>
                  ))}
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {rows.map((row, index) => (
                  <tr key={String(row.id ?? index)}>
                    {columns.map((column) => (
                      <td key={column} className="max-w-xs px-4 py-3 text-slate-700">
                        <span className="line-clamp-3">{formatValue(row[column])}</span>
                      </td>
                    ))}
                    <td className="px-4 py-3">
                      {row.id && row.leida !== true ? (
                        <form action={markNotificationRead}>
                          <input name="id" type="hidden" value={String(row.id)} />
                          <button className="rounded-md bg-[var(--accent)] px-3 py-2 text-xs font-semibold text-white">
                            Marcar leida
                          </button>
                        </form>
                      ) : (
                        <span className="text-xs text-[var(--muted)]">Sin accion</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
