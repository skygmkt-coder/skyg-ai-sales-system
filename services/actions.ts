"use server";

import { revalidatePath } from "next/cache";
import { getSupabaseClient } from "@/lib/supabase/client";
import type { TableName, TableRow } from "@/types/database";

type MutationResponse = Promise<{ error: { message: string } | null }>;
type MutableQuery = {
  update: (row: TableRow) => { eq: (column: string, value: string) => MutationResponse };
  insert: (row: TableRow) => MutationResponse;
};

function formDataToRow(formData: FormData) {
  const row: TableRow = {};

  for (const [key, value] of formData.entries()) {
    if (key.startsWith("_")) {
      continue;
    }

    const text = value.toString().trim();
    if (text.length > 0) {
      row[key] = text;
    }
  }

  return row;
}

export async function upsertTableRow(
  table: TableName,
  path: string,
  formData: FormData,
) {
  const supabase = getSupabaseClient();

  if (!supabase) {
    throw new Error("Missing Supabase environment variables.");
  }

  const row = formDataToRow(formData);
  const id = formData.get("id")?.toString();

  const query = supabase.from(table) as unknown as MutableQuery;
  const response = id ? await query.update(row).eq("id", id) : await query.insert(row);

  if (response.error) {
    throw new Error(response.error.message);
  }

  revalidatePath(path);
}
