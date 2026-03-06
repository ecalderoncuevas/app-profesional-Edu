"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { getAllItems } from "@/lib/data";
import { applyFilters, computeKpis } from "@/lib/report";
import { useReportFilters } from "./report-filters";
import { AlertTriangle, CheckCircle2, Database, Euro } from "lucide-react";

function eur(n: number) {
  return n.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
}

export function KpiCards() {
  const { filters } = useReportFilters();
  const items = React.useMemo(() => applyFilters(getAllItems(), filters), [filters]);
  const kpi = React.useMemo(() => computeKpis(items), [items]);

  const cards = [
    {
      label: "Total registros",
      value: kpi.total,
      icon: Database,
      accent: "#4B3F3E",
    },
    {
      label: "Abiertas",
      value: kpi.open,
      icon: AlertTriangle,
      accent: "#F54C49",
    },
    {
      label: "Cerradas",
      value: kpi.closed,
      icon: CheckCircle2,
      accent: "#755E5E",
    },
    {
      label: "Importe total",
      value: eur(kpi.amountTotal),
      icon: Euro,
      accent: "#CA605E",
      isText: true,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-4">
      {cards.map(({ label, value, icon: Icon, accent, isText }) => (
        <Card key={label} style={{ borderTop: `3px solid ${accent}` }}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <span
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: "#755E5E", fontFamily: "Geist, sans-serif" }}
              >
                {label}
              </span>
              <div
                className="w-8 h-8 rounded flex items-center justify-center"
                style={{ background: `${accent}18` }}
              >
                <Icon className="w-4 h-4" style={{ color: accent }} />
              </div>
            </div>
            <div
              className={`font-bold ${isText ? "text-xl" : "text-3xl"}`}
              style={{ color: "#332222", fontFamily: "Geist, sans-serif" }}
            >
              {value}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}