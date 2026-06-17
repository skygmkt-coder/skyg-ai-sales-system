"use server";

import { revalidatePath } from "next/cache";
import { getSupabaseClient } from "@/lib/supabase/client";
import type { ActionState } from "@/types/actions";
import type { TableName, TableRow } from "@/types/database";

type MutationResponse = Promise<{ error: { message: string } | null }>;
type MutableQuery = {
  update: (row: TableRow) => { eq: (column: string, value: string) => MutationResponse };
  insert: (row: TableRow) => MutationResponse;
};
type SelectableQuery = {
  select: (columns: string) => {
    eq: (column: string, value: string) => {
      maybeSingle: () => Promise<{ data: TableRow | null; error: { message: string } | null }>;
    };
  };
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
    const values = formData.getAll(name);
    const value = values.length > 0 ? values[values.length - 1] : null;
    const parsed = parseFieldValue(type, value);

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

async function actionResult(
  successMessage: string,
  operation: () => Promise<void>,
): Promise<ActionState> {
  try {
    await operation();

    return { status: "success", message: successMessage };
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "No se pudo completar la accion.",
    };
  }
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

export async function approveProspecto(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const id = formData.get("id")?.toString();

  if (!id) {
    return { status: "error", message: "Falta el ID del prospecto." };
  }

  return actionResult("Prospecto aprobado y lead sincronizado.", async () => {
    const supabase = getSupabaseClient();

    if (!supabase) {
      throw new Error("Missing Supabase environment variables.");
    }

    const prospectQuery = supabase.from("prospectos_ai") as unknown as SelectableQuery;
    const { data: prospect, error: prospectError } = await prospectQuery
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (prospectError) {
      throw new Error(prospectError.message);
    }

    await mutateTable(
      "prospectos_ai",
      "/prospectos-ai",
      {
        aprobado: true,
        estatus: "aprobado",
        resultado_contacto: "sin_contactar",
        convertido_a_lead: true,
      },
      id,
    );

    if (prospect) {
      const leadPayload = {
        nombre_completo: String(prospect.nombre_contacto ?? prospect.nombre_empresa ?? ""),
        negocio: String(prospect.nombre_empresa ?? ""),
        temperatura_lead: "Prospecto calificado",
        ai_lead_score: typeof prospect.score_prospeccion === "number" ? prospect.score_prospeccion : undefined,
        ai_interes_detectado: String(prospect.motivo_oportunidad ?? ""),
        ai_requiere_humano: true,
        estatus_lead: "prospecto_calificado",
        pipeline_stage: "prospecto_calificado",
      };

      await mutateTable("leads", "/leads", {
        ...leadPayload,
      }, prospect.lead_id ? String(prospect.lead_id) : null);
    }

    revalidatePath("/prospectos-ai");
    revalidatePath("/leads");
    revalidatePath("/dashboard");
  });
}

export async function saveService(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  return actionResult(
    formData.get("id") ? "Servicio actualizado." : "Servicio creado.",
    async () => {
      await mutateTable(
        "servicios_empresa",
        "/servicios",
        formDataToTypedRow(formData, serviceFields),
        formData.get("id")?.toString(),
      );
    },
  );
}

export async function toggleServiceActive(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const id = formData.get("id")?.toString();

  if (!id) {
    return { status: "error", message: "Falta el ID del servicio." };
  }

  return actionResult("Estado del servicio actualizado.", async () => {
    await mutateTable(
      "servicios_empresa",
      "/servicios",
      { activo: formData.get("activo")?.toString() === "true" },
      id,
    );
  });
}

export async function saveFaq(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  return actionResult(
    formData.get("id") ? "FAQ actualizada." : "FAQ creada.",
    async () => {
      await mutateTable(
        "faqs_empresa",
        "/faqs",
        formDataToTypedRow(formData, faqFields),
        formData.get("id")?.toString(),
      );
    },
  );
}

export async function toggleFaqActive(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const id = formData.get("id")?.toString();

  if (!id) {
    return { status: "error", message: "Falta el ID de la FAQ." };
  }

  return actionResult("Estado de la FAQ actualizado.", async () => {
    await mutateTable(
      "faqs_empresa",
      "/faqs",
      { activo: formData.get("activo")?.toString() === "true" },
      id,
    );
  });
}

export async function saveAgentProfile(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const id = formData.get("id")?.toString();

  if (!id) {
    return { status: "error", message: "Falta el ID del agente." };
  }

  return actionResult("Agente actualizado.", async () => {
    await mutateTable(
      "ai_agent_profiles",
      "/agente-ia",
      formDataToTypedRow(formData, agentProfileFields),
      id,
    );
  });
}

export async function markNotificationRead(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const id = formData.get("id")?.toString();

  if (!id) {
    return { status: "error", message: "Falta el ID de la notificacion." };
  }

  return actionResult("Notificacion marcada como leida.", async () => {
    await mutateTable("notificaciones", "/notificaciones", { leida: true }, id);
  });
}
