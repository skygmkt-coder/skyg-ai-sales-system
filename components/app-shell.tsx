import type { ReactNode } from "react";
import { GlobalHeader } from "@/components/global-header";
import { Sidebar } from "@/components/sidebar";
import { listTable } from "@/services/read";

export async function AppShell({ children }: { children: ReactNode }) {
  const [{ data: notifications }, { data: users }] = await Promise.all([
    listTable("notificaciones", 5),
    listTable("usuarios_equipo", 1),
  ]);

  return (
    <div className="min-h-screen md:grid md:grid-cols-[18rem_1fr]">
      <Sidebar />
      <main className="min-w-0 px-4 py-6 md:px-8">
        <GlobalHeader notifications={notifications} user={users[0] ?? null} />
        {children}
      </main>
    </div>
  );
}
