import type { TableName, TableRow } from "@/types/database";
import { upsertTableRow } from "@/services/actions";

type Field = {
  name: string;
  label: string;
  type?: "text" | "textarea";
  placeholder?: string;
};

export function EditorCard({
  title,
  table,
  path,
  fields,
  initialRow,
}: {
  title: string;
  table: TableName;
  path: string;
  fields: Field[];
  initialRow?: TableRow;
}) {
  const action = upsertTableRow.bind(null, table, path);

  return (
    <form action={action} className="rounded-md border border-[var(--line)] bg-white p-5">
      <h3 className="text-lg font-semibold">{title}</h3>
      {initialRow?.id ? (
        <input name="id" type="hidden" defaultValue={String(initialRow.id)} />
      ) : null}
      <div className="mt-4 grid gap-4">
        {fields.map((field) => (
          <label key={field.name} className="grid gap-1 text-sm font-medium text-slate-700">
            {field.label}
            {field.type === "textarea" ? (
              <textarea
                name={field.name}
                rows={4}
                className="rounded-md border border-[var(--line)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
                defaultValue={String(initialRow?.[field.name] ?? "")}
                placeholder={field.placeholder}
              />
            ) : (
              <input
                name={field.name}
                className="rounded-md border border-[var(--line)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
                defaultValue={String(initialRow?.[field.name] ?? "")}
                placeholder={field.placeholder}
              />
            )}
          </label>
        ))}
      </div>
      <button className="mt-5 rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white">
        Guardar
      </button>
    </form>
  );
}
