"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { HelpCircle, ExternalLink } from "lucide-react";

const HELP: Record<string, { title: string; body: string; showManual?: boolean }> = {
  home: {
    title: "Inicio — Panel de Control",
    body: "Muestra un resumen de KPIs (incidencias abiertas, cerradas, importe total) y accesos rápidos a Listado, Informe y Ayuda. Es el punto de entrada de la aplicación.",
  },
  listado: {
    title: "Listado de Incidencias",
    body: "Muestra todos los registros ordenados por fecha descendente. Cada tarjeta tiene un icono según la categoría (Hardware, Software, Red), el estado en color diferenciado, y el botón «Ver» para ir al detalle. Usa la topbar para crear nuevas incidencias o exportar.",
  },
  detalle: {
    title: "Detalle de Incidencia",
    body: "Vista completa de una incidencia: categoría, responsable, fecha, importe y notas. Usa «Volver al listado» para regresar o «Cambiar estado» para alternar entre abierta/cerrada.",
  },
  informe: {
    title: "Informe y Analítica",
    body: "Aplica filtros (estado, categoría, responsable, rango de fechas) para segmentar los datos. Los KPIs se actualizan automáticamente. El gráfico muestra la distribución por categoría. La tabla resume los registros filtrados.",
    showManual: true,
  },
  ayuda: {
    title: "Centro de Ayuda",
    body: "Accede al manual completo, consulta la ayuda contextual de cada pantalla o sigue las instrucciones de instalación del APK en Android.",
    showManual: true,
  },
};

export function HelpButton({ helpKey }: { helpKey: string }) {
  const content = HELP[helpKey] ?? {
    title: "Ayuda",
    body: "No hay ayuda definida para esta pantalla.",
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="flex items-center gap-1.5 transition-colors hover:text-white"
          style={{
            borderColor: "#F54C49",
            color: "#F54C49",
            fontFamily: "Geist, sans-serif",
            fontWeight: 600,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = "#F54C49";
            (e.currentTarget as HTMLElement).style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = "transparent";
            (e.currentTarget as HTMLElement).style.color = "#F54C49";
          }}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          Ayuda
        </Button>
      </DialogTrigger>
      <DialogContent
        className="sm:max-w-md"
        style={{ fontFamily: "Geist, sans-serif" }}
      >
        <DialogHeader>
          <DialogTitle
            style={{
              color: "#332222",
              fontFamily: "Geist, sans-serif",
              fontWeight: 700,
            }}
          >
            {content.title}
          </DialogTitle>
        </DialogHeader>
        <div
          className="text-sm leading-relaxed"
          style={{ color: "#4B3F3E", fontFamily: "Geist, sans-serif" }}
        >
          {content.body}
        </div>
        {content.showManual && (
          <div className="pt-2">
            <a
              href="/help/manual.html"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold underline-offset-2 hover:underline"
              style={{ color: "#F54C49", fontFamily: "Geist, sans-serif" }}
            >
              <ExternalLink className="w-4 h-4" />
              Ver manual completo
            </a>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}