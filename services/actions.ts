"use server";

import { revalidatePath } from "next/cache";
import { getSupabaseClient } from "@/lib/supabase/client";
import type { TableName, TableRow } from "@/types/database";

type MutationResponse = Promise<{ error: { message: string } | null }>;
type MutableQuery = {
  update: (row: TableRow) => { eq: (column: string, value: string) => MutationResponse };
  insert: (row: TableRow) => MutationResponse;
};
type FieldType = "string" | "number" | "boolean";
type FieldTypes = Record<string, FieldType>;

const serviceFields: FieldTypes = {
  nombre: "string",
  categoria: "string",
  descripcion: "string",
  precio_desde: "number",
  requiere_cotizacion: "boolean",
  permite_reserva: "boolean",
  activo: "boolean",
};

const faqFields: FieldTypes = {
  pregunta: "string",
  respuesta: "string",
  categoria: "string",
  activo: "boolean",
};

const agentProfileFields: FieldTypes = {
  nombre: "string",
  personalidad: "string",
  tono: "string",
  objetivo_principal: "string",
  puede_prospectar: "boolean",
  puede_calificar: "boolean",
  puede_agendar: "boolean",
  puede_dar_seguimiento: "boolean",
  puede_negociar: "boolean",
  puede_cerrar_venta: "boolean",
  activo: "boolean",
};

function parseFieldValue(type: FieldType, value: FormDataEntryValue | null) {
  if (type === "boolean") {
    return value?.toString() === "true";
  }

  if (value === null) {
    return undefined;
  }

  const text = value.toString().trim();

  if (type === "number") {
    return text.length > 0 ? Number(text) : undefined;
  }

  return text;
}

function formDataToTypedRow(formData: FormData, fields: FieldTypes) {
  const row: TableRow = {};

  for (const [name, type] of Object.entries(fields)) {
    const parsed = parseFieldValue(type, formData.get(name));

    if (parsed !== undefined) {
      row[name] = parsed;
    }
  }

  return row;
}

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

async function mutateTable(
  table: TableName,
  path: string,
  row: TableRow,
  id?: string | null,
) {
  const supabase = getSupabaseClient();

  if (!supabase) {
    throw new Error("Missing Supabase environment variables.");
  }

  const query = supabase.from(table) as unknown as MutableQuery;
  const response = id ? await query.update(row).eq("id", id) : await query.insert(row);

  if (response.error) {
    throw new Error(response.error.message);
  }

  revalidatePath(path);
}

export async function upsertTableRow(
  table: TableName,
  path: string,
  formData: FormData,
) {
  const row = formDataToRow(formData);
  const id = formData.get("id")?.toString();

  await mutateTable(table, path, row, id);
}

export async function approveProspecto(formData: FormData) {
  const id = formData.get("id")?.toString();

  if (!id) {
    throw new Error("Missing prospect id.");
  }

  await mutateTable(
    "prospectos_ai",
    "/prospectos-ai",
    {
      aprobado: true,
      estatus: "aprobado",
      resultado_contacto: "sin_contactar",
    },
    id,
  );
}

export async function saveService(formData: FormData) {
  await mutateTable(
    "servicios_empresa",
    "/servicios",
    formDataToTypedRow(formData, serviceFields),
    formData.get("id")?.toString(),
  );
}

export async function toggleServiceActive(formData: FormData) {
  const id = formData.get("id")?.toString();

  if (!id) {
    throw new Error("Missing service id.");
  }

  await mutateTable(
    "servicios_empresa",
    "/servicios",
    { activo: formData.get("activo")?.toString() === "true" },
    id,
  );
}

export async function saveFaq(formData: FormData) {
  await mutateTable(
    "faqs_empresa",
    "/faqs",
    formDataToTypedRow(formData, faqFields),
    formData.get("id")?.toString(),
  );
}

export async function toggleFaqActive(formData: FormData) {
  const id = formData.get("id")?.toString();

  if (!id) {
    throw new Error("Missing FAQ id.");
  }

  await mutateTable(
    "faqs_empresa",
    "/faqs",
    { activo: formData.get("activo")?.toString() === "true" },
    id,
  );
}

export async function saveAgentProfile(formData: FormData) {
  const id = formData.get("id")?.toString();

  if (!id) {
    throw new Error("Missing agent profile id.");
  }

  await mutateTable(
    "ai_agent_profiles",
    "/agente-ia",
    formDataToTypedRow(formData, agentProfileFields),
    id,
  );
}

export async function markNotificationRead(formData: FormData) {
  const id = formData.get("id")?.toString();

  if (!id) {
    throw new Error("Missing notification id.");
  }

  await mutateTable("notificaciones", "/notificaciones", { leida: true }, id);
}
