import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, HelpCircle, BookOpen, Smartphone } from "lucide-react";
import Link from "next/link";

const sections = [
  {
    icon: BookOpen,
    title: "Manual de usuario",
    accent: "#F54C49",
    content: (
      <>
        <p
          className="text-sm mb-4"
          style={{ color: "#4B3F3E", fontFamily: "Geist, sans-serif" }}
        >
          Documentación completa de la aplicación: pantallas, flujos de trabajo y
          configuración básica.
        </p>
        <a
          href="/help/manual.html"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90"
          style={{
            background: "#F54C49",
            color: "#fff",
            fontFamily: "Geist, sans-serif",
            textDecoration: "none",
          }}
        >
          <ExternalLink className="w-4 h-4" />
          Abrir manual.html
        </a>
      </>
    ),
  },
  {
    icon: HelpCircle,
    title: "Ayuda contextual",
    accent: "#CA605E",
    content: (
      <p
        className="text-sm"
        style={{ color: "#4B3F3E", fontFamily: "Geist, sans-serif" }}
      >
        Cada pantalla dispone de un botón{" "}
        <strong
          style={{
            fontWeight: 700,
            background: "rgba(245,76,73,0.1)",
            color: "#F54C49",
            padding: "1px 6px",
            borderRadius: "4px",
          }}
        >
          ?
        </strong>{" "}
        en la cabecera. Púlsalo para ver la ayuda específica de esa sección.
      </p>
    ),
  },
  {
    icon: Smartphone,
    title: "Instalación en Android",
    accent: "#A06665",
    content: (
      <ol
        className="text-sm space-y-1 list-decimal list-inside"
        style={{ color: "#4B3F3E", fontFamily: "Geist, sans-serif" }}
      >
        <li>Descarga el archivo <code className="text-xs px-1 py-0.5 rounded" style={{ background: "#f0ebe9" }}>app-debug.apk</code> en tu móvil.</li>
        <li>Habilita "Fuentes desconocidas" en Ajustes → Seguridad.</li>
        <li>Toca el archivo APK para instalar.</li>
        <li>Abre <strong>TI Manager</strong> desde el cajón de aplicaciones.</li>
        <li>Para desinstalar: mantén pulsado el icono → Desinstalar.</li>
      </ol>
    ),
  },
];

export default function AyudaPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Centro de Ayuda"
        description="Manual de usuario, ayuda contextual e información de instalación."
        helpKey="ayuda"
      />

      <div className="grid gap-4 md:grid-cols-3">
        {sections.map(({ icon: Icon, title, accent, content }) => (
          <Card key={title} style={{ borderTop: `3px solid ${accent}` }}>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: `${accent}18` }}
                >
                  <Icon className="w-4 h-4" style={{ color: accent }} />
                </div>
                <CardTitle
                  className="text-sm font-semibold"
                  style={{ color: "#332222", fontFamily: "Geist, sans-serif" }}
                >
                  {title}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-0">{content}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}