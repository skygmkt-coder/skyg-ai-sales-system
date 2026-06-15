import type { TableRow } from "@/types/database";

export type DataColumn =
  | string
  | {
      key: string;
      label: string;
      fallbackKeys?: string[];
    };

function formatValue(value: unknown) {
  if (value === null || value === undefined || value === "") {
    return "-";
  }

  if (typeof value === "object") {
    return JSON.stringify(value);
  }

  return String(value);
}

function getColumnKey(column: DataColumn) {
  return typeof column === "string" ? column : column.key;
}

function getColumnLabel(column: DataColumn) {
  return typeof column === "string" ? column.replaceAll("_", " ") : column.label;
}

function getColumnValue(row: TableRow, column: DataColumn) {
  const keys = typeof column === "string" ? [column] : [column.key, ...(column.fallbackKeys ?? [])];
  const key = keys.find((candidate) => row[candidate] !== undefined && row[candidate] !== null);

  return key ? row[key] : undefined;
}

export function DataTable({
  rows,
  columns,
  emptyLabel,
}: {
  rows: TableRow[];
  columns: DataColumn[];
  emptyLabel: string;
}) {
  if (rows.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-[var(--line)] bg-white p-8 text-center text-sm text-[var(--muted)]">
        {emptyLabel}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-md border border-[var(--line)] bg-white">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[var(--line)] text-sm">
          <thead className="bg-slate-50">
            <tr>
              {columns.map((column) => (
                <th
                  key={getColumnKey(column)}
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500"
                >
                  {getColumnLabel(column)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--line)]">
            {rows.map((row, index) => (
              <tr key={String(row.id ?? index)}>
                {columns.map((column) => (
                  <td key={getColumnKey(column)} className="max-w-xs px-4 py-3 text-slate-700">
                    <span className="line-clamp-2">{formatValue(getColumnValue(row, column))}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
