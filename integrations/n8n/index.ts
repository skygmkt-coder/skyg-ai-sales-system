export type N8nWorkflowEvent =
  | "prospect_created"
  | "prospect_approved"
  | "lead_qualified"
  | "human_escalation_requested";

export async function triggerN8nWorkflow(_event: N8nWorkflowEvent, _payload: unknown) {
  void _event;
  void _payload;
  throw new Error("n8n integration is not implemented yet.");
}
