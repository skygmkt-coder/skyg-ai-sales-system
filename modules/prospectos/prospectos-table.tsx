"use client";

import { useActionState } from "react";
import { ActionMessage, SubmitButton } from "@/components/action-feedback";
import { Notice } from "@/components/notice";
import { approveProspecto } from "@/services/actions";
import { initialActionState } from "@/types/actions";
import type { TableRow } from "@/types/database";

const columns = [
  "nombre_empresa",
  "categoria",
  "score_prospeccion",
  "motivo_oportunidad",
  "estatus",
  "aprobado",
  "contactado",
  "convertido_a_lead",
];

function formatValue(value: unknown) {
  if (value === null || value === undefined || value === "") {
    return "-";
  }

  if (typeof value === "boolean") {
    return value ? "Si" : "No";
  }

  return String(value);
}

function ApproveForm({ id }: { id: string }) {
  const [state, formAction] = useActionState(approveProspecto, initialActionState);

  return (
    <form action={formAction} className="grid gap-2">
      <input name="id" type="hidden" value={id} />
      <SubmitButton pendingLabel="Aprobando...">Aprobar</SubmitButton>
      <ActionMessage state={state} />
    </form>
  );
}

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
      {rows.length === 0 ? (
        <div className="rounded-md border border-dashed border-[var(--line)] bg-white p-8 text-center text-sm text-[var(--muted)]">
          No hay prospectos AI visibles para la llave anon actual.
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
                      {row.id ? (
                        <ApproveForm id={String(row.id)} />
                      ) : (
                        <span className="text-xs text-[var(--muted)]">Sin ID</span>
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
