import { Sidebar } from "@/components/sidebar";
import { Topbar } from "@/components/topbar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh" style={{ background: "#F8F6F6" }}>
      <Sidebar />
      {/* Main content pushed right to account for fixed sidebar (w-64 = 256px) */}
      <div className="md:pl-64 min-h-dvh flex flex-col">
        <Topbar />
        <main className="flex-1 p-4 md:p-8 max-w-5xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}