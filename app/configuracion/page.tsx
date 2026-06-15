import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";

const sources = ["landing", "store", "booking", "academy", "documents"];

export default function ConfiguracionPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Sistema"
        title="Configuracion"
        description="Centro de control para activar fuentes conectadas, integraciones y reutilizacion por cliente."
      />
      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-md border border-[var(--line)] bg-white p-5">
          <h3 className="text-lg font-semibold">Fuentes de conocimiento</h3>
          <div className="mt-4 grid gap-3">
            {sources.map((source) => (
              <label key={source} className="flex items-center justify-between rounded-md border border-[var(--line)] px-3 py-2 text-sm">
                <span>{source}</span>
                <input type="checkbox" disabled className="h-4 w-4" />
              </label>
            ))}
          </div>
        </article>
        <article className="rounded-md border border-[var(--line)] bg-white p-5">
          <h3 className="text-lg font-semibold">Modulo reusable</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Preparado para operar standalone y conectarse despues con SKYG OS,
            SKYG Academy, SIRF, RenaSer o sistemas cliente.
          </p>
        </article>
      </section>
    </AppShell>
  );
}
