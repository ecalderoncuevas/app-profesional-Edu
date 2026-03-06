"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  List,
  BarChart3,
  HelpCircle,
  MonitorCog,
} from "lucide-react";

const nav = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/listado", label: "Listado", icon: List },
  { href: "/informe", label: "Informe", icon: BarChart3 },
  { href: "/ayuda", label: "Ayuda", icon: HelpCircle },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="hidden md:flex md:flex-col md:w-64 md:min-h-dvh md:fixed md:left-0 md:top-0 md:bottom-0 md:z-30"
      style={{ background: "#332222" }}
    >
      {/* Logo area */}
      <div className="flex items-center gap-3 px-5 py-6 border-b border-white/10">
        <div
          className="flex items-center justify-center w-9 h-9 rounded-lg flex-shrink-0"
          style={{ background: "#F54C49" }}
        >
          <MonitorCog className="w-5 h-5 text-white" />
        </div>
        <div>
          <div
            className="text-white font-bold text-sm leading-tight"
            style={{ fontFamily: "Geist, sans-serif", letterSpacing: "-0.01em" }}
          >
            TI Manager
          </div>
          <div
            className="text-white/40 text-xs mt-0.5"
            style={{ fontFamily: "Geist, sans-serif" }}
          >
            Gestión de Incidencias
          </div>
        </div>
      </div>

      {/* Nav label */}
      <div className="px-5 pt-5 pb-2">
        <span
          className="text-white/30 text-xs font-bold uppercase tracking-widest"
          style={{ fontFamily: "Geist, sans-serif" }}
        >
          Menú
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 px-3 flex-1">
        {nav.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150"
              style={
                active
                  ? {
                    background: "#F54C49",
                    color: "#fff",
                    fontWeight: 600,
                  }
                  : {
                    color: "rgba(255,255,255,0.65)",
                    fontWeight: 400,
                  }
              }
              onMouseEnter={(e) => {
                if (!active) {
                  (e.currentTarget as HTMLElement).style.background =
                    "rgba(255,255,255,0.08)";
                  (e.currentTarget as HTMLElement).style.color =
                    "rgba(255,255,255,0.9)";
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  (e.currentTarget as HTMLElement).style.background =
                    "transparent";
                  (e.currentTarget as HTMLElement).style.color =
                    "rgba(255,255,255,0.65)";
                }
              }}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span style={{ fontFamily: "Geist, sans-serif" }}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-white/10">
        <div
          className="text-xs"
          style={{ color: "rgba(255,255,255,0.3)", fontFamily: "Geist, sans-serif" }}
        >
          v1.0 · Next.js + shadcn/ui
        </div>
      </div>
    </aside>
  );
}