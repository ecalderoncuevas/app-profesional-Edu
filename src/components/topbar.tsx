"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ChevronDown,
  Download,
  RefreshCw,
  PlusCircle,
  User,
} from "lucide-react";

const PAGE_LABELS: Record<string, string> = {
  "/": "Inicio",
  "/listado": "Listado de Incidencias",
  "/informe": "Informe y Analítica",
  "/ayuda": "Centro de Ayuda",
};

export function Topbar() {
  const pathname = usePathname();

  // Handle dynamic routes like /detalle/1001
  let label =
    PAGE_LABELS[pathname] ??
    (pathname.startsWith("/detalle/") ? "Detalle de Incidencia" : pathname);

  return (
    <header
      className="sticky top-0 z-20 border-b"
      style={{
        background: "#F8F6F6",
        borderColor: "#e8e0e0",
      }}
    >
      <div className="flex items-center justify-between gap-4 px-6 py-3">
        {/* Breadcrumb / page label */}
        <div>
          <span
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: "#755E5E", fontFamily: "Geist, sans-serif" }}
          >
            {label}
          </span>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="outline"
            size="sm"
            style={{
              borderColor: "#332222",
              color: "#332222",
              fontFamily: "Geist, sans-serif",
              fontWeight: 500,
            }}
            className="hover:bg-[#332222] hover:text-white transition-colors"
          >
            <Link href="/informe">Ver Informe</Link>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                size="sm"
                style={{
                  background: "#F54C49",
                  color: "#fff",
                  fontFamily: "Geist, sans-serif",
                  fontWeight: 600,
                  border: "none",
                }}
                className="hover:opacity-90 transition-opacity"
              >
                Acciones
                <ChevronDown className="ml-1 w-3.5 h-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              style={{
                fontFamily: "Geist, sans-serif",
                border: "1px solid #e8e0e0",
              }}
            >
              <DropdownMenuItem
                onClick={() => alert("Nueva incidencia (placeholder)")}
                className="gap-2 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" style={{ color: "#F54C49" }} />
                Nueva incidencia
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => alert("Exportar (placeholder)")}
                className="gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" style={{ color: "#4B3F3E" }} />
                Exportar datos
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => alert("Sincronizar (placeholder)")}
                className="gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" style={{ color: "#4B3F3E" }} />
                Sincronizar
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User avatar */}
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
            style={{ background: "#332222", fontFamily: "Geist, sans-serif" }}
            title="Usuario">
            <User className="w-4 h-4" />
          </div>
        </div>
      </div>
    </header>
  );
}