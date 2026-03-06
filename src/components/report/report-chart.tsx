"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";
import { getAllItems } from "@/lib/data";
import { applyFilters, groupByCategory } from "@/lib/report";
import { useReportFilters } from "./report-filters";

// Brand palette from style guide
const BRAND_COLORS = {
  count: "#F54C49",   // Primary Accent
  amount: "#CA605E",  // Secondary Accent
};

function eur(n: number) {
  return n.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-lg p-3 shadow-lg"
        style={{
          background: "#332222",
          border: "1px solid rgba(255,255,255,0.1)",
          fontFamily: "Geist, sans-serif",
        }}
      >
        <p
          className="text-xs font-bold uppercase tracking-wider mb-2"
          style={{ color: "rgba(255,255,255,0.5)" }}
        >
          {label}
        </p>
        {payload.map((entry: any) => (
          <div key={entry.dataKey} className="flex items-center gap-2 text-sm">
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: entry.color }}
            />
            <span style={{ color: "rgba(255,255,255,0.7)" }}>
              {entry.dataKey === "count" ? "Registros" : "Importe"}:
            </span>
            <span className="font-semibold" style={{ color: "#fff" }}>
              {entry.dataKey === "amount" ? eur(entry.value) : entry.value}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function ReportChart() {
  const { filters } = useReportFilters();
  const items = React.useMemo(() => applyFilters(getAllItems(), filters), [filters]);
  const data = React.useMemo(() => groupByCategory(items), [items]);

  if (data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle
            style={{ color: "#332222", fontFamily: "Geist, sans-serif" }}
          >
            Distribución por categoría
          </CardTitle>
        </CardHeader>
        <CardContent className="h-[280px] flex items-center justify-center">
          <p
            className="text-sm"
            style={{ color: "#755E5E", fontFamily: "Geist, sans-serif" }}
          >
            Sin datos para los filtros seleccionados.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle
          style={{ color: "#332222", fontFamily: "Geist, sans-serif" }}
        >
          Distribución por categoría
        </CardTitle>
        <p
          className="text-xs font-bold uppercase tracking-wider"
          style={{ color: "#755E5E", fontFamily: "Geist, sans-serif" }}
        >
          Registros e importe agrupados
        </p>
      </CardHeader>
      <CardContent className="h-[300px] pr-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 4, right: 4, left: 0, bottom: 4 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(117,94,94,0.15)"
              vertical={false}
            />
            <XAxis
              dataKey="category"
              tick={{
                fontSize: 12,
                fontFamily: "Geist, sans-serif",
                fill: "#755E5E",
              }}
              axisLine={{ stroke: "#e8e0e0" }}
              tickLine={false}
            />
            <YAxis
              tick={{
                fontSize: 11,
                fontFamily: "Geist, sans-serif",
                fill: "#755E5E",
              }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              formatter={(value) =>
                value === "count" ? "Registros" : "Importe (€)"
              }
              wrapperStyle={{
                fontFamily: "Geist, sans-serif",
                fontSize: "12px",
                color: "#4B3F3E",
              }}
            />
            <Bar
              dataKey="count"
              fill={BRAND_COLORS.count}
              radius={[4, 4, 0, 0]}
              maxBarSize={48}
            />
            <Bar
              dataKey="amount"
              fill={BRAND_COLORS.amount}
              radius={[4, 4, 0, 0]}
              maxBarSize={48}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}