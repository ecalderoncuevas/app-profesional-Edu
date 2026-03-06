"use client";

import * as React from "react";
import { getAllItems } from "@/lib/data";
import { defaultFilters, getOwners, type ReportFilters } from "@/lib/report";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";

// mini-store simple para que otros componentes lean los filtros
let listeners: Array<() => void> = [];
let current: ReportFilters = defaultFilters();

export function useReportFilters() {
  const [, force] = React.useState(0);
  React.useEffect(() => {
    const fn = () => force((x) => x + 1);
    listeners.push(fn);
    return () => {
      listeners = listeners.filter((l) => l !== fn);
    };
  }, []);
  return {
    filters: current,
    setFilters: (next: ReportFilters) => {
      current = next;
      listeners.forEach((l) => l());
    },
  };
}

const labelStyle: React.CSSProperties = {
  fontFamily: "Geist, sans-serif",
  fontSize: "0.7rem",
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "#755E5E",
};

export function ReportFilters() {
  const { filters, setFilters } = useReportFilters();
  const owners = React.useMemo(() => getOwners(), []);
  const items = React.useMemo(() => getAllItems(), []);
  const categories = React.useMemo(() => {
    const s = new Set(items.map((x) => x.category));
    return Array.from(s).sort();
  }, [items]);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle
          className="text-sm"
          style={{ color: "#332222", fontFamily: "Geist, sans-serif" }}
        >
          Filtros
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid gap-4 md:grid-cols-5">
          {/* Estado */}
          <div className="space-y-2">
            <Label style={labelStyle}>Estado</Label>
            <Select
              value={filters.status}
              onValueChange={(v) => setFilters({ ...filters, status: v as any })}
            >
              <SelectTrigger
                style={{
                  fontFamily: "Geist, sans-serif",
                  borderColor: "#e8e0e0",
                }}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent style={{ fontFamily: "Geist, sans-serif" }}>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="open">Abiertas</SelectItem>
                <SelectItem value="closed">Cerradas</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Categoría */}
          <div className="space-y-2">
            <Label style={labelStyle}>Categoría</Label>
            <Select
              value={filters.category}
              onValueChange={(v) => setFilters({ ...filters, category: v as any })}
            >
              <SelectTrigger
                style={{ fontFamily: "Geist, sans-serif", borderColor: "#e8e0e0" }}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent style={{ fontFamily: "Geist, sans-serif" }}>
                <SelectItem value="all">Todas</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Responsable */}
          <div className="space-y-2">
            <Label style={labelStyle}>Responsable</Label>
            <Select
              value={filters.owner}
              onValueChange={(v) => setFilters({ ...filters, owner: v as any })}
            >
              <SelectTrigger
                style={{ fontFamily: "Geist, sans-serif", borderColor: "#e8e0e0" }}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent style={{ fontFamily: "Geist, sans-serif" }}>
                <SelectItem value="all">Todos</SelectItem>
                {owners.map((o) => (
                  <SelectItem key={o} value={o}>{o}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Desde */}
          <div className="space-y-2">
            <Label style={labelStyle}>Desde</Label>
            <Input
              type="date"
              value={filters.from ?? ""}
              onChange={(e) =>
                setFilters({ ...filters, from: e.target.value || undefined })
              }
              style={{
                fontFamily: "Geist, sans-serif",
                borderColor: "#e8e0e0",
                color: "#332222",
              }}
            />
          </div>

          {/* Hasta + Reset */}
          <div className="space-y-2">
            <Label style={labelStyle}>Hasta</Label>
            <div className="flex gap-2">
              <Input
                type="date"
                value={filters.to ?? ""}
                onChange={(e) =>
                  setFilters({ ...filters, to: e.target.value || undefined })
                }
                style={{
                  fontFamily: "Geist, sans-serif",
                  borderColor: "#e8e0e0",
                  color: "#332222",
                }}
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => setFilters(defaultFilters())}
                title="Restablecer filtros"
                style={{
                  borderColor: "#332222",
                  color: "#332222",
                  flexShrink: 0,
                }}
                className="hover:bg-[#332222] hover:text-white transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}