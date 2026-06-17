"use client";

import { useFormStatus } from "react-dom";
import type { ActionState } from "@/types/actions";

export function ActionMessage({ state }: { state: ActionState }) {
  if (state.status === "idle" || !state.message) {
    return null;
  }

  const className =
    state.status === "success"
      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
      : "border-red-200 bg-red-50 text-red-800";

  return (
    <div className={`rounded-md border px-3 py-2 text-sm ${className}`}>
      {state.message}
    </div>
  );
}

export function SubmitButton({
  children,
  pendingLabel = "Guardando...",
  variant = "primary",
}: {
  children: string;
  pendingLabel?: string;
  variant?: "primary" | "secondary";
}) {
  const { pending } = useFormStatus();
  const className =
    variant === "primary"
      ? "rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
      : "rounded-md border border-[var(--line)] px-3 py-2 text-xs font-semibold disabled:opacity-60";

  return (
    <button className={className} disabled={pending}>
      {pending ? pendingLabel : children}
    </button>
  );
}
