"use client";

import { useActionState } from "react";
import { ActionMessage, SubmitButton } from "@/components/action-feedback";
import { Notice } from "@/components/notice";
import { formatCurrencyMXN } from "@/lib/formatters";
import { saveService, toggleServiceActive } from "@/services/actions";
import { initialActionState } from "@/types/actions";
import type { TableRow } from "@/types/database";

function value(row: TableRow | undefined, key: string) {
  return String(row?.[key] ?? "");
}

function checked(row: TableRow | undefined, key: string, fallback = false) {
  return typeof row?.[key] === "boolean" ? Boolean(row[key]) : fallback;
}

function ServiceForm({ row }: { row?: TableRow }) {
  const isEditing = Boolean(row?.id);
  const [state, formAction] = useActionState(saveService, initialActionState);

  return (
    <form action={formAction} className="rounded-md border border-[var(--line)] bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-semibold">
          {isEditing ? `Editar ${value(row, "nombre") || "servicio"}` : "Nuevo servicio"}
        </h3>
        {row?.id ? <input name="id" type="hidden" value={String(row.id)} /> : null}
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Nombre
          <input name="nombre" defaultValue={value(row, "nombre")} className="rounded-md border border-[var(--line)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]" />
        </label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Categoria
          <input name="categoria" defaultValue={value(row, "categoria")} className="rounded-md border border-[var(--line)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]" />
        </label>
        <label className="grid gap-1 text-sm font-medium text-slate-700 md:col-span-2">
          Descripcion
          <textarea name="descripcion" rows={3} defaultValue={value(row, "descripcion")} className="rounded-md border border-[var(--line)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]" />
        </label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Precio desde
          <input name="precio_desde" defaultValue={value(row, "precio_desde")} className="rounded-md border border-[var(--line)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]" />
          <span className="text-xs font-normal text-[var(--muted)]">
            {formatCurrencyMXN(row?.precio_desde)}
          </span>
        </label>
        <div className="grid gap-2 text-sm font-medium text-slate-700">
          <label className="flex items-center gap-2">
            <input name="requiere_cotizacion" type="hidden" value="false" />
            <input name="requiere_cotizacion" type="checkbox" value="true" defaultChecked={checked(row, "requiere_cotizacion")} />
            Requiere cotizacion
          </label>
          <label className="flex items-center gap-2">
            <input name="permite_reserva" type="hidden" value="false" />
            <input name="permite_reserva" type="checkbox" value="true" defaultChecked={checked(row, "permite_reserva")} />
            Permite reserva
          </label>
          <label className="flex items-center gap-2">
            <input name="activo" type="hidden" value="false" />
            <input name="activo" type="checkbox" value="true" defaultChecked={checked(row, "activo", true)} />
            Activo
          </label>
        </div>
      </div>
      <div className="mt-5 grid gap-3">
        <SubmitButton>Guardar servicio</SubmitButton>
        <ActionMessage state={state} />
      </div>
    </form>
  );
}

function ToggleServiceForm({ row }: { row: TableRow }) {
  const [state, formAction] = useActionState(toggleServiceActive, initialActionState);

  return (
    <form action={formAction} className="grid gap-2">
      <input name="id" type="hidden" value={String(row.id)} />
      <input name="activo" type="hidden" value={checked(row, "activo") ? "false" : "true"} />
      <SubmitButton variant="secondary" pendingLabel="Actualizando...">
        {checked(row, "activo") ? "Desactivar" : "Activar"}
      </SubmitButton>
      <ActionMessage state={state} />
    </form>
  );
}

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
      <ServiceForm />
      {rows.length === 0 ? (
        <div className="rounded-md border border-dashed border-[var(--line)] bg-white p-8 text-center text-sm text-[var(--muted)]">
          No hay servicios visibles para la llave anon actual.
        </div>
      ) : (
        <div className="grid gap-4">
          {rows.map((row, index) => (
            <article key={String(row.id ?? index)} className="grid gap-4 rounded-md border border-[var(--line)] bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{value(row, "nombre") || "Servicio sin nombre"}</h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {value(row, "categoria") || "Sin categoria"} · Desde {formatCurrencyMXN(row.precio_desde)}
                  </p>
                </div>
                {row.id ? (
                  <ToggleServiceForm row={row} />
                ) : null}
              </div>
              <p className="text-sm leading-6 text-slate-700">{value(row, "descripcion") || "Sin descripcion"}</p>
              <ServiceForm row={row} />
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
