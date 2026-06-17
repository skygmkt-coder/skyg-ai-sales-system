"use client";

import { useActionState } from "react";
import { ActionMessage, SubmitButton } from "@/components/action-feedback";
import { Notice } from "@/components/notice";
import { saveAgentProfile } from "@/services/actions";
import { initialActionState } from "@/types/actions";
import type { TableRow } from "@/types/database";

function value(row: TableRow | null, key: string) {
  return String(row?.[key] ?? "");
}

function checked(row: TableRow | null, key: string, fallback = false) {
  return typeof row?.[key] === "boolean" ? Boolean(row[key]) : fallback;
}

const permissionFields = [
  { name: "puede_prospectar", label: "Puede prospectar" },
  { name: "puede_calificar", label: "Puede calificar" },
  { name: "puede_agendar", label: "Puede agendar" },
  { name: "puede_dar_seguimiento", label: "Puede dar seguimiento" },
  { name: "puede_negociar", label: "Puede negociar" },
  { name: "puede_cerrar_venta", label: "Puede cerrar venta" },
  { name: "activo", label: "Activo" },
];

export function AgentProfileEditor({
  row,
  error,
}: {
  row: TableRow | null;
  error: string | null;
}) {
  const [state, formAction] = useActionState(saveAgentProfile, initialActionState);

  return (
    <>
      <Notice message={error} />
      {!row ? (
        <div className="rounded-md border border-dashed border-[var(--line)] bg-white p-8 text-center text-sm text-[var(--muted)]">
          No hay perfil activo visible para la llave anon actual.
        </div>
      ) : (
        <form action={formAction} className="rounded-md border border-[var(--line)] bg-white p-5">
          <input name="id" type="hidden" value={String(row.id)} />
          <h3 className="text-lg font-semibold">Perfil activo del agente IA</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <label className="grid gap-1 text-sm font-medium text-slate-700">
              Nombre
              <input name="nombre" defaultValue={value(row, "nombre")} className="rounded-md border border-[var(--line)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]" />
            </label>
            <label className="grid gap-1 text-sm font-medium text-slate-700">
              Tono
              <input name="tono" defaultValue={value(row, "tono")} className="rounded-md border border-[var(--line)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]" />
            </label>
            <label className="grid gap-1 text-sm font-medium text-slate-700 md:col-span-2">
              Personalidad
              <textarea name="personalidad" rows={3} defaultValue={value(row, "personalidad")} className="rounded-md border border-[var(--line)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]" />
            </label>
            <label className="grid gap-1 text-sm font-medium text-slate-700 md:col-span-2">
              Objetivo principal
              <textarea name="objetivo_principal" rows={3} defaultValue={value(row, "objetivo_principal")} className="rounded-md border border-[var(--line)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]" />
            </label>
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {permissionFields.map((field) => (
              <label key={field.name} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <input name={field.name} type="hidden" value="false" />
                <input
                  name={field.name}
                  type="checkbox"
                  value="true"
                  defaultChecked={checked(row, field.name, field.name === "activo")}
                />
                {field.label}
              </label>
            ))}
          </div>
          <div className="mt-5 grid gap-3">
            <SubmitButton>Guardar agente</SubmitButton>
            <ActionMessage state={state} />
          </div>
        </form>
      )}
    </>
  );
}
