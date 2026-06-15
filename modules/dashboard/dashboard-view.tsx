import { Notice } from "@/components/notice";
import type { DashboardResumen } from "@/types/database";

const metrics: Array<{ keys: Array<keyof DashboardResumen>; label: string }> = [
  { keys: ["total_leads", "total_prospectos"], label: "Leads" },
  { keys: ["leads_calientes", "prospectos_calificados"], label: "Prospectos calificados" },
  { keys: ["escalamientos_pendientes", "leads_abiertos"], label: "Escalamientos pendientes" },
  { keys: ["total_threads", "conversaciones_pendientes"], label: "Threads de inbox" },
  { keys: ["mensajes_no_leidos"], label: "Mensajes no leidos" },
  { keys: ["notificaciones_no_leidas"], label: "Notificaciones no leidas" },
];

export function DashboardView({
  summary,
  error,
}: {
  summary: DashboardResumen | null;
  error: string | null;
}) {
  return (
    <>
      <Notice message={error} />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => (
          <article
            key={metric.label}
            className="rounded-md border border-[var(--line)] bg-white p-5"
          >
            <p className="text-sm font-medium text-[var(--muted)]">{metric.label}</p>
            <p className="mt-3 text-3xl font-semibold">
              {String(metric.keys.map((key) => summary?.[key]).find((value) => value !== undefined) ?? 0)}
            </p>
          </article>
        ))}
      </section>
      <section className="mt-6 rounded-md border border-[var(--line)] bg-white p-5">
        <h3 className="text-lg font-semibold">Reglas operativas</h3>
        <div className="mt-4 grid gap-3 text-sm leading-6 text-slate-700 md:grid-cols-2">
          <p>La IA es SDR, no closer.</p>
          <p>Usar siempre &quot;Prospecto calificado&quot;.</p>
          <p>La IA no contacta prospectos sin aprobacion admin.</p>
          <p>Negociacion, cotizacion y cierre pasan por aprobacion humana.</p>
        </div>
      </section>
    </>
  );
}
