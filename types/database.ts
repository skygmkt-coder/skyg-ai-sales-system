export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type TableRow = {
  id?: string | number;
  created_at?: string;
  updated_at?: string;
  [key: string]: Json | undefined;
};

export type DashboardResumen = {
  total_prospectos?: number;
  prospectos_calificados?: number;
  leads_abiertos?: number;
  conversaciones_pendientes?: number;
  agendamientos_hoy?: number;
  conversion_rate?: number;
  [key: string]: Json | undefined;
};

export type Database = {
  public: {
    Tables: {
      agendamientos_ai: { Row: TableRow; Insert: TableRow; Update: TableRow };
      ai_agent_knowledge: { Row: TableRow; Insert: TableRow; Update: TableRow };
      ai_agent_knowledge_sources: { Row: TableRow; Insert: TableRow; Update: TableRow };
      ai_agent_profiles: { Row: TableRow; Insert: TableRow; Update: TableRow };
      ai_escalamientos: { Row: TableRow; Insert: TableRow; Update: TableRow };
      ai_knowledge_sync_logs: { Row: TableRow; Insert: TableRow; Update: TableRow };
      ai_lead_qualification_rules: { Row: TableRow; Insert: TableRow; Update: TableRow };
      clientes_empresas: { Row: TableRow; Insert: TableRow; Update: TableRow };
      conversaciones: { Row: TableRow; Insert: TableRow; Update: TableRow };
      conversaciones_participantes: { Row: TableRow; Insert: TableRow; Update: TableRow };
      faqs_empresa: { Row: TableRow; Insert: TableRow; Update: TableRow };
      leads: { Row: TableRow; Insert: TableRow; Update: TableRow };
      notificaciones: { Row: TableRow; Insert: TableRow; Update: TableRow };
      prospectos_ai: { Row: TableRow; Insert: TableRow; Update: TableRow };
      servicios_empresa: { Row: TableRow; Insert: TableRow; Update: TableRow };
      tareas_seguimiento: { Row: TableRow; Insert: TableRow; Update: TableRow };
      usuarios_areas: { Row: TableRow; Insert: TableRow; Update: TableRow };
      usuarios_equipo: { Row: TableRow; Insert: TableRow; Update: TableRow };
    };
    Views: {
      dashboard_comercial_resumen: { Row: DashboardResumen };
      inbox_conversaciones: { Row: TableRow };
      inbox_mensajes_thread: { Row: TableRow };
      inbox_threads: { Row: TableRow };
      inbox_threads_acceso: { Row: TableRow };
    };
    Functions: {
      asignar_responsable_lead: { Args: Record<string, Json>; Returns: Json };
      calificar_lead_ai: { Args: Record<string, Json>; Returns: Json };
      sync_agent_knowledge_base: { Args: Record<string, Json>; Returns: Json };
    };
  };
};

export type TableName = keyof Database["public"]["Tables"];
export type ViewName = keyof Database["public"]["Views"];
