import { getAllItems } from "@/lib/data";
import { computeKpis } from "@/lib/report";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { List, BarChart3, HelpCircle, AlertTriangle, CheckCircle2, Euro } from "lucide-react";

export default function HomePage() {
  const items = getAllItems();
  const kpi = computeKpis(items);

  const quickLinks = [
    {
      href: "/listado",
      label: "Listado de Incidencias",
      description: "Ver y gestionar todas las incidencias registradas.",
      icon: List,
      accent: "#F54C49",
    },
    {
      href: "/informe",
      label: "Informe y Analítica",
      description: "Filtros, KPIs, gráficos y tabla de datos.",
      icon: BarChart3,
      accent: "#CA605E",
    },
    {
      href: "/ayuda",
      label: "Centro de Ayuda",
      description: "Manual de usuario, ayuda contextual e instalación.",
      icon: HelpCircle,
      accent: "#755E5E",
    },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Panel de Control"
        description="Gestión de incidencias TI — Hardware, Software y Red."
        helpKey="home"
      />

      {/* KPI Banner */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card style={{ borderLeft: "4px solid #F54C49" }}>
          <CardContent className="p-5 flex items-center gap-4">
            <div
              className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(245,76,73,0.1)" }}
            >
              <AlertTriangle className="w-5 h-5" style={{ color: "#F54C49" }} />
            </div>
            <div>
              <div
                className="text-xs font-bold uppercase tracking-widest mb-0.5"
                style={{ color: "#755E5E", fontFamily: "Geist, sans-serif" }}
              >
                Abiertas
              </div>
              <div
                className="text-3xl font-bold"
                style={{ color: "#332222", fontFamily: "Geist, sans-serif" }}
              >
                {kpi.open}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card style={{ borderLeft: "4px solid #4B3F3E" }}>
          <CardContent className="p-5 flex items-center gap-4">
            <div
              className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(75,63,62,0.1)" }}
            >
              <CheckCircle2 className="w-5 h-5" style={{ color: "#4B3F3E" }} />
            </div>
            <div>
              <div
                className="text-xs font-bold uppercase tracking-widest mb-0.5"
                style={{ color: "#755E5E", fontFamily: "Geist, sans-serif" }}
              >
                Cerradas
              </div>
              <div
                className="text-3xl font-bold"
                style={{ color: "#332222", fontFamily: "Geist, sans-serif" }}
              >
                {kpi.closed}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card style={{ borderLeft: "4px solid #A06665" }}>
          <CardContent className="p-5 flex items-center gap-4">
            <div
              className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(160,102,101,0.1)" }}
            >
              <Euro className="w-5 h-5" style={{ color: "#A06665" }} />
            </div>
            <div>
              <div
                className="text-xs font-bold uppercase tracking-widest mb-0.5"
                style={{ color: "#755E5E", fontFamily: "Geist, sans-serif" }}
              >
                Importe total
              </div>
              <div
                className="text-3xl font-bold"
                style={{ color: "#332222", fontFamily: "Geist, sans-serif" }}
              >
                {kpi.amountTotal.toFixed(2)} €
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick links */}
      <div>
        <p
          className="text-xs font-bold uppercase tracking-widest mb-4"
          style={{ color: "#755E5E", fontFamily: "Geist, sans-serif" }}
        >
          Acceso rápido
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link key={link.href} href={link.href} className="block group">
                <Card className="h-full transition-all duration-200 group-hover:shadow-md group-hover:-translate-y-0.5">
                  <CardContent className="p-5">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                      style={{ background: `${link.accent}18` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: link.accent }} />
                    </div>
                    <div
                      className="font-semibold mb-1"
                      style={{ color: "#332222", fontFamily: "Geist, sans-serif" }}
                    >
                      {link.label}
                    </div>
                    <div
                      className="text-sm"
                      style={{ color: "#755E5E", fontFamily: "Geist, sans-serif" }}
                    >
                      {link.description}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}