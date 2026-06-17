"use client";

import { useActionState } from "react";
import { ActionMessage, SubmitButton } from "@/components/action-feedback";
import { Notice } from "@/components/notice";
import { saveFaq, toggleFaqActive } from "@/services/actions";
import { initialActionState } from "@/types/actions";
import type { TableRow } from "@/types/database";

function value(row: TableRow | undefined, key: string) {
  return String(row?.[key] ?? "");
}

function isActive(row: TableRow) {
  return row.activo !== false;
}

function FaqForm({ row }: { row?: TableRow }) {
  const [state, formAction] = useActionState(saveFaq, initialActionState);

  return (
    <form action={formAction} className="rounded-md border border-[var(--line)] bg-white p-5">
      <h3 className="text-lg font-semibold">{row?.id ? "Editar FAQ" : "Nueva FAQ"}</h3>
      {row?.id ? <input name="id" type="hidden" value={String(row.id)} /> : null}
      <div className="mt-4 grid gap-4">
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Pregunta
          <textarea name="pregunta" rows={2} defaultValue={value(row, "pregunta")} className="rounded-md border border-[var(--line)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]" />
        </label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Respuesta
          <textarea name="respuesta" rows={4} defaultValue={value(row, "respuesta")} className="rounded-md border border-[var(--line)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]" />
        </label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Categoria
          <input name="categoria" defaultValue={value(row, "categoria")} className="rounded-md border border-[var(--line)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]" />
        </label>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
          <input name="activo" type="hidden" value="false" />
          <input name="activo" type="checkbox" value="true" defaultChecked={row ? isActive(row) : true} />
          Activo
        </label>
      </div>
      <div className="mt-5 grid gap-3">
        <SubmitButton>Guardar FAQ</SubmitButton>
        <ActionMessage state={state} />
      </div>
    </form>
  );
}

function ToggleFaqForm({ row }: { row: TableRow }) {
  const [state, formAction] = useActionState(toggleFaqActive, initialActionState);

  return (
    <form action={formAction} className="grid gap-2">
      <input name="id" type="hidden" value={String(row.id)} />
      <input name="activo" type="hidden" value={isActive(row) ? "false" : "true"} />
      <SubmitButton variant="secondary" pendingLabel="Actualizando...">
        {isActive(row) ? "Desactivar" : "Activar"}
      </SubmitButton>
      <ActionMessage state={state} />
    </form>
  );
}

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
      <FaqForm />
      {rows.length === 0 ? (
        <div className="rounded-md border border-dashed border-[var(--line)] bg-white p-8 text-center text-sm text-[var(--muted)]">
          No hay FAQs visibles para la llave anon actual.
        </div>
      ) : (
        <div className="grid gap-4">
          {rows.map((row, index) => (
            <article key={String(row.id ?? index)} className="grid gap-4 rounded-md border border-[var(--line)] bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{value(row, "pregunta") || "FAQ sin pregunta"}</h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">{value(row, "categoria") || "Sin categoria"}</p>
                </div>
                {row.id ? (
                  <ToggleFaqForm row={row} />
                ) : null}
              </div>
              <p className="text-sm leading-6 text-slate-700">{value(row, "respuesta") || "Sin respuesta"}</p>
              <FaqForm row={row} />
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
