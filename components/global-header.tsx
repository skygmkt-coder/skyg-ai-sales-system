import Link from "next/link";
import type { TableRow } from "@/types/database";

function BellIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h5m6 0a3 3 0 1 1-6 0m6 0H9" />
    </svg>
  );
}

export function GlobalHeader({
  notifications,
  user,
}: {
  notifications: TableRow[];
  user: TableRow | null;
}) {
  const unreadCount = notifications.filter((notification) => notification.leida !== true).length;
  const userName = String(user?.nombre_completo ?? user?.nombre ?? "Usuario");
  const userRole = String(user?.rol ?? user?.usuario_rol ?? "Sin rol visible");
  const initials = userName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase() || "U";

  return (
    <header className="mb-6 flex items-center justify-end gap-3 border-b border-[var(--line)] bg-[var(--background)] pb-4">
      <details className="relative">
        <summary className="flex cursor-pointer list-none items-center gap-2 rounded-md border border-[var(--line)] bg-white px-3 py-2 text-sm font-semibold text-slate-700">
          <BellIcon />
          <span>Notificaciones</span>
          {unreadCount > 0 ? (
            <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 text-xs text-white">
              {unreadCount}
            </span>
          ) : null}
        </summary>
        <div className="absolute right-0 z-20 mt-2 w-80 rounded-md border border-[var(--line)] bg-white p-3 shadow-lg">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold">Notificaciones recientes</p>
            <Link href="/notificaciones" className="text-xs font-semibold text-[var(--accent)]">
              Ver todas
            </Link>
          </div>
          {notifications.length === 0 ? (
            <p className="rounded-md border border-dashed border-[var(--line)] p-3 text-sm text-[var(--muted)]">
              No hay notificaciones visibles.
            </p>
          ) : (
            <div className="grid gap-2">
              {notifications.slice(0, 5).map((notification, index) => (
                <article key={String(notification.id ?? index)} className="rounded-md bg-slate-50 p-3">
                  <p className="text-sm font-semibold">{String(notification.titulo ?? "Notificacion")}</p>
                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-600">
                    {String(notification.mensaje ?? "")}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </details>
      <details className="relative">
        <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-[var(--line)] bg-white py-1 pl-1 pr-3 text-sm font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--accent)] text-white">
            {initials}
          </span>
          <span>{userName}</span>
        </summary>
        <div className="absolute right-0 z-20 mt-2 w-56 rounded-md border border-[var(--line)] bg-white p-3 text-sm shadow-lg">
          <p className="font-semibold">Perfil: {userName}</p>
          <p className="mt-1 text-[var(--muted)]">Rol: {userRole}</p>
          <Link href="/configuracion" className="mt-3 block rounded-md px-2 py-2 hover:bg-slate-50">
            Configuracion
          </Link>
          <button className="block w-full rounded-md px-2 py-2 text-left text-slate-500" disabled>
            Cerrar sesion
          </button>
        </div>
      </details>
    </header>
  );
}
