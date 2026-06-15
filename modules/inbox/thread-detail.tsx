import Link from "next/link";
import { Notice } from "@/components/notice";
import type { TableRow } from "@/types/database";

export function ThreadDetail({
  messages,
  error,
}: {
  messages: TableRow[];
  error: string | null;
}) {
  return (
    <>
      <Link href="/inbox" className="text-sm font-semibold text-[var(--accent)]">
        Volver al inbox
      </Link>
      <Notice message={error} />
      <div className="mt-4 grid gap-3">
        {messages.length === 0 ? (
          <div className="rounded-md border border-dashed border-[var(--line)] bg-white p-8 text-center text-sm text-[var(--muted)]">
            No hay mensajes para este thread.
          </div>
        ) : (
          messages.map((message, index) => (
            <article
              key={String(message.id ?? index)}
              className="rounded-md border border-[var(--line)] bg-white p-4"
            >
              <div className="flex flex-wrap justify-between gap-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <span>Emisor: {String(message.emisor ?? message.remitente_tipo ?? message.autor ?? "mensaje")}</span>
                <span>Canal: {String(message.canal ?? "-")}</span>
                <span>{String(message.created_at ?? "")}</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-800">
                {String(message.contenido ?? message.mensaje ?? message.texto ?? "")}
              </p>
            </article>
          ))
        )}
      </div>
    </>
  );
}
