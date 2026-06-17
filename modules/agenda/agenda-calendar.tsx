import { Notice } from "@/components/notice";
import type { TableRow } from "@/types/database";

function eventDate(row: TableRow) {
  return String(row.fecha_confirmada ?? row.fecha_sugerida ?? "");
}

function formatDateTime(value: string) {
  if (!value) {
    return { date: "-", time: "-" };
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return { date: value, time: "-" };
  }

  return {
    date: new Intl.DateTimeFormat("es-MX", { dateStyle: "medium" }).format(date),
    time: new Intl.DateTimeFormat("es-MX", { hour: "2-digit", minute: "2-digit" }).format(date),
  };
}

export function AgendaCalendar({
  rows,
  error,
}: {
  rows: TableRow[];
  error: string | null;
}) {
  return (
    <section className="grid gap-4">
      <Notice message={error} />
      <div className="rounded-md border border-[var(--line)] bg-white p-4 text-sm text-slate-600">
        Vista preparada para filtros por rol: admin ve todo, vendedor ve solo sus eventos.
        Google Calendar Sync queda como integracion futura.
      </div>
      {rows.length === 0 ? (
        <div className="rounded-md border border-dashed border-[var(--line)] bg-white p-8 text-center text-sm text-[var(--muted)]">
          No hay agendamientos visibles para la llave anon actual.
        </div>
      ) : (
        <div className="grid gap-3">
          {rows.map((row, index) => {
            const date = formatDateTime(eventDate(row));

            return (
              <article
                key={String(row.id ?? index)}
                className="grid gap-3 rounded-md border border-[var(--line)] bg-white p-4 md:grid-cols-[10rem_1fr_auto]"
              >
                <div>
                  <p className="text-sm font-semibold">{date.date}</p>
                  <p className="text-sm text-[var(--muted)]">{date.time}</p>
                </div>
                <div>
                  <h3 className="font-semibold">{String(row.lead_nombre ?? "-")}</h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    Responsable: {String(row.responsable ?? "-")} · Canal: {String(row.canal ?? "-")}
                  </p>
                  {row.notas ? (
                    <p className="mt-2 text-sm leading-6 text-slate-700">{String(row.notas)}</p>
                  ) : null}
                </div>
                <span className="h-fit rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                  {String(row.estatus ?? "pendiente")}
                </span>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
