"use client";

import * as React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getAllItems } from "@/lib/data";
import { applyFilters } from "@/lib/report";
import { useReportFilters } from "./report-filters";

function eur(n: number) {
  return n.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
}

const headStyle: React.CSSProperties = {
  fontFamily: "Geist, sans-serif",
  fontSize: "0.7rem",
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "#755E5E",
};

export function ReportTable() {
  const { filters } = useReportFilters();
  const items = React.useMemo(
    () => applyFilters(getAllItems(), filters),
    [filters]
  );

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle
          style={{ color: "#332222", fontFamily: "Geist, sans-serif" }}
        >
          Registros filtrados
        </CardTitle>
        <span
          className="text-xs font-bold uppercase tracking-wider"
          style={{ color: "#755E5E", fontFamily: "Geist, sans-serif" }}
        >
          {items.length} resultado{items.length !== 1 ? "s" : ""}
        </span>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow style={{ borderBottom: "2px solid #e8e0e0" }}>
              <TableHead style={headStyle}>ID</TableHead>
              <TableHead style={headStyle}>Título</TableHead>
              <TableHead style={headStyle}>Categoría</TableHead>
              <TableHead style={headStyle}>Responsable</TableHead>
              <TableHead style={headStyle}>Fecha</TableHead>
              <TableHead style={{ ...headStyle, textAlign: "right" }}>
                Estado
              </TableHead>
              <TableHead style={{ ...headStyle, textAlign: "right" }}>
                Importe
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center py-10"
                  style={{ color: "#755E5E", fontFamily: "Geist, sans-serif" }}
                >
                  Sin resultados para los filtros seleccionados.
                </TableCell>
              </TableRow>
            )}
            {items.map((it) => {
              const isOpen = it.status === "open";
              return (
                <TableRow
                  key={it.id}
                  className="transition-colors"
                  style={{ cursor: "default" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "rgba(245,76,73,0.04)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "transparent";
                  }}
                >
                  <TableCell
                    style={{
                      fontFamily: "Geist, sans-serif",
                      fontWeight: 600,
                      color: "#F54C49",
                    }}
                  >
                    <Link
                      href={`/detalle/${it.id}`}
                      className="underline-offset-2 hover:underline"
                    >
                      #{it.id}
                    </Link>
                  </TableCell>
                  <TableCell
                    className="max-w-[240px] truncate"
                    style={{
                      fontFamily: "Geist, sans-serif",
                      color: "#332222",
                    }}
                  >
                    {it.title}
                  </TableCell>
                  <TableCell
                    style={{ fontFamily: "Geist, sans-serif", color: "#4B3F3E" }}
                  >
                    {it.category}
                  </TableCell>
                  <TableCell
                    style={{ fontFamily: "Geist, sans-serif", color: "#4B3F3E" }}
                  >
                    {it.owner}
                  </TableCell>
                  <TableCell
                    style={{ fontFamily: "Geist, sans-serif", color: "#755E5E" }}
                  >
                    {new Date(it.date + "T00:00:00").toLocaleDateString("es-ES")}
                  </TableCell>
                  <TableCell className="text-right">
                    <span
                      className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider"
                      style={
                        isOpen
                          ? {
                            background: "rgba(245,76,73,0.1)",
                            color: "#F54C49",
                          }
                          : {
                            background: "rgba(117,94,94,0.1)",
                            color: "#755E5E",
                          }
                      }
                    >
                      {isOpen ? "Abierta" : "Cerrada"}
                    </span>
                  </TableCell>
                  <TableCell
                    className="text-right font-medium"
                    style={{
                      fontFamily: "Geist, sans-serif",
                      color: "#332222",
                    }}
                  >
                    {eur(it.amount)}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}