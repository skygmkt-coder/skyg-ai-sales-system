import Link from "next/link";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/prospectos-ai", label: "Prospectos AI" },
  { href: "/leads", label: "Leads" },
  { href: "/inbox", label: "Shared Inbox" },
  { href: "/agente-ia", label: "Agente IA" },
  { href: "/servicios", label: "Servicios" },
  { href: "/faqs", label: "FAQs" },
  { href: "/agenda-ai", label: "Agenda AI" },
  { href: "/notificaciones", label: "Notificaciones" },
  { href: "/configuracion", label: "Configuracion" },
];

export function Sidebar() {
  return (
    <aside className="flex min-h-screen w-full flex-col border-r border-[var(--line)] bg-white px-4 py-5 md:w-72">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
          SKYG
        </p>
        <h1 className="mt-2 text-xl font-semibold">AI Sales System</h1>
      </div>
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto rounded-md border border-[var(--line)] bg-slate-50 p-3 text-xs leading-5 text-slate-600">
        La IA actua como SDR: prospecta, califica, educa, da seguimiento e
        intenta agendar. Cierre, cotizacion y negociacion requieren aprobacion humana.
      </div>
    </aside>
  );
}
