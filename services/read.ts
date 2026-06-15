import { getSupabaseClient } from "@/lib/supabase/client";
import type { DashboardResumen, TableName, TableRow, ViewName } from "@/types/database";

type ReadResult<T> = {
  data: T[];
  error: string | null;
};

export async function listTable(
  table: TableName,
  limit = 50,
): Promise<ReadResult<TableRow>> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return { data: [], error: "Missing Supabase environment variables." };
  }

  const { data, error } = await supabase
    .from(table)
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  return {
    data: (data ?? []) as TableRow[],
    error: error?.message ?? null,
  };
}

export async function listView(
  view: ViewName,
  limit = 50,
): Promise<ReadResult<TableRow>> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return { data: [], error: "Missing Supabase environment variables." };
  }

  const { data, error } = await supabase.from(view).select("*").limit(limit);

  return {
    data: (data ?? []) as TableRow[],
    error: error?.message ?? null,
  };
}

export async function getDashboardResumen() {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return {
      data: null,
      error: "Missing Supabase environment variables.",
    };
  }

  const { data, error } = await supabase
    .from("dashboard_comercial_resumen")
    .select("*")
    .limit(1)
    .maybeSingle();

  return {
    data: data as DashboardResumen | null,
    error: error?.message ?? null,
  };
}

export async function getThreadMessages(threadId: string) {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return { data: [], error: "Missing Supabase environment variables." };
  }

  const { data, error } = await supabase
    .from("inbox_mensajes_thread")
    .select("*")
    .eq("thread_id", threadId)
    .order("created_at", { ascending: true })
    .limit(100);

  return {
    data: (data ?? []) as TableRow[],
    error: error?.message ?? null,
  };
}

export async function getActiveAgentProfile() {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return { data: null, error: "Missing Supabase environment variables." };
  }

  const { data, error } = await supabase
    .from("ai_agent_profiles")
    .select("*")
    .eq("activo", true)
    .limit(1)
    .maybeSingle();

  return {
    data: data as TableRow | null,
    error: error?.message ?? null,
  };
}
