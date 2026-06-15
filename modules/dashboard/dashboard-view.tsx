import { Notice } from "@/components/notice";
import type { DashboardResumen } from "@/types/database";

const metrics: Array<{ key: keyof DashboardResumen; label: string }> = [
  { key: "total_prospectos", label: "Prospectos" },
  { key: "prospectos_calificados", label: "Prospectos calificados" },
  { key: "leads_abiertos", label: "Leads abiertos" },
  { key: "conversaciones_pendientes", label: "Conversaciones pendientes" },
  { key: "agendamientos_hoy", label: "Agendamientos hoy" },
  { key: "conversion_rate", label: "Conversion" },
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
            key={String(metric.key)}
            className="rounded-md border border-[var(--line)] bg-white p-5"
          >
            <p className="text-sm font-medium text-[var(--muted)]">{metric.label}</p>
            <p className="mt-3 text-3xl font-semibold">
              {String(summary?.[metric.key] ?? 0)}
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
