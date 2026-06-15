"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-[var(--background)] px-6 py-8">
      <div className="max-w-xl rounded-md border border-red-200 bg-white p-5">
        <p className="text-sm font-semibold text-red-700">No se pudieron cargar los datos.</p>
        <p className="mt-2 text-sm leading-6 text-slate-600">{error.message}</p>
        <button
          onClick={reset}
          className="mt-4 rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white"
        >
          Reintentar
        </button>
      </div>
    </div>
  );
}
