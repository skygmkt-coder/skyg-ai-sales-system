export type ExternalSystem = "skyg-os" | "skyg-academy" | "sirf" | "renaser" | "client";

export async function syncWithExternalSystem(_system: ExternalSystem, _payload: unknown) {
  void _system;
  void _payload;
  throw new Error("External system sync is not implemented yet.");
}
