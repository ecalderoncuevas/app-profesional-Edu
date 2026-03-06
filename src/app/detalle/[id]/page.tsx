import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { getItemById } from "@/lib/data";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CalendarDays, User, Tag, Euro, FileText } from "lucide-react";
import { DetalleActions } from "./detalle-actions";

export default async function DetallePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = getItemById(id);
  if (!item) return notFound();

  const isOpen = item.status === "open";

  const fields = [
    { label: "Categoría", value: item.category, icon: Tag },
    { label: "Responsable", value: item.owner, icon: User },
    {
      label: "Fecha",
      value: new Date(item.date + "T00:00:00").toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),
      icon: CalendarDays,
    },
    {
      label: "Importe",
      value: `${item.amount.toFixed(2)} €`,
      icon: Euro,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Detalle de Incidencia"
        description={`ID: ${item.id} — Vista completa de la incidencia seleccionada.`}
        helpKey="detalle"
      />

      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2
                className="font-bold text-xl truncate"
                style={{ color: "#332222", fontFamily: "Geist, sans-serif" }}
              >
                {item.title}
              </h2>
              <span
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: "#755E5E", fontFamily: "Geist, sans-serif" }}
              >
                #{item.id}
              </span>
            </div>
            <span
              className="inline-flex items-center px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider flex-shrink-0"
              style={
                isOpen
                  ? { background: "rgba(245,76,73,0.1)", color: "#F54C49" }
                  : { background: "rgba(117,94,94,0.1)", color: "#755E5E" }
              }
            >
              {isOpen ? "Abierta" : "Cerrada"}
            </span>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Fields grid */}
          <div className="grid gap-4 md:grid-cols-2">
            {fields.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="flex items-start gap-3 p-3 rounded-lg"
                style={{ background: "rgba(248,246,246,0.8)", border: "1px solid #e8e0e0" }}
              >
                <div
                  className="w-8 h-8 rounded flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: "rgba(245,76,73,0.08)" }}
                >
                  <Icon className="w-4 h-4" style={{ color: "#F54C49" }} />
                </div>
                <div>
                  <div
                    className="text-xs font-bold uppercase tracking-wider mb-0.5"
                    style={{ color: "#755E5E", fontFamily: "Geist, sans-serif" }}
                  >
                    {label}
                  </div>
                  <div
                    className="text-sm font-medium"
                    style={{ color: "#332222", fontFamily: "Geist, sans-serif" }}
                  >
                    {value}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Notes */}
          {item.notes && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-4 h-4" style={{ color: "#755E5E" }} />
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: "#755E5E", fontFamily: "Geist, sans-serif" }}
                >
                  Notas
                </span>
              </div>
              <p
                className="text-sm p-3 rounded-lg"
                style={{
                  background: "#F8F6F6",
                  border: "1px solid #e8e0e0",
                  color: "#4B3F3E",
                  fontFamily: "Geist, sans-serif",
                }}
              >
                {item.notes}
              </p>
            </div>
          )}

          {/* Client-side action buttons */}
          <DetalleActions />
        </CardContent>
      </Card>
    </div>
  );
}
