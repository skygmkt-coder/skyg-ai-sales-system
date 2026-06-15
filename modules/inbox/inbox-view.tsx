import Link from "next/link";
import { Notice } from "@/components/notice";
import type { TableRow } from "@/types/database";

export function InboxView({
  threads,
  error,
}: {
  threads: TableRow[];
  error: string | null;
}) {
  return (
    <>
      <Notice message={error} />
      <div className="grid gap-3">
        {threads.length === 0 ? (
          <div className="rounded-md border border-dashed border-[var(--line)] bg-white p-8 text-center text-sm text-[var(--muted)]">
            No hay threads de inbox.
          </div>
        ) : (
          threads.map((thread, index) => {
            const id = String(thread.thread_id ?? thread.id ?? index);
            return (
              <Link
                key={id}
                href={`/inbox/${id}`}
                className="rounded-md border border-[var(--line)] bg-white p-4 transition hover:border-[var(--accent)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-semibold">
                    {String(thread.nombre_completo ?? thread.nombre_contacto ?? thread.titulo ?? `Thread ${id}`)}
                  </h3>
                  <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                    {String(thread.estado ?? "abierto")}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  {String(thread.ultimo_mensaje ?? thread.canal ?? "Sin ultimo mensaje")}
                  {thread.responsable ? ` · ${String(thread.responsable)}` : ""}
                </p>
              </Link>
            );
          })
        )}
      </div>
    </>
  );
}
