import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { getAllItems } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Monitor, Wifi, Package, HelpCircle } from "lucide-react";

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  Hardware: Monitor,
  Software: Package,
  Red: Wifi,
  Otros: HelpCircle,
};

const CATEGORY_COLORS: Record<string, string> = {
  Hardware: "#F54C49",
  Software: "#CA605E",
  Red: "#A06665",
  Otros: "#755E5E",
};

export default function ListadoPage() {
  const items = getAllItems();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Listado de Incidencias"
        description={`${items.length} registros en total — ordenados por fecha descendente.`}
        helpKey="listado"
      />

      <div className="grid gap-3">
        {items.map((it) => {
          const Icon = CATEGORY_ICONS[it.category] ?? HelpCircle;
          const color = CATEGORY_COLORS[it.category] ?? "#755E5E";
          const isOpen = it.status === "open";

          return (
            <Card
              key={it.id}
              className="transition-all duration-150 hover:shadow-sm hover:-translate-y-px"
            >
              <CardContent className="p-4 flex items-center gap-4">
                {/* Category icon */}
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}18` }}
                >
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div
                    className="font-semibold truncate"
                    style={{ color: "#332222", fontFamily: "Geist, sans-serif" }}
                  >
                    {it.title}
                  </div>
                  <div
                    className="text-xs mt-0.5 truncate"
                    style={{ color: "#755E5E", fontFamily: "Geist, sans-serif" }}
                  >
                    {it.category} · {it.owner} ·{" "}
                    {new Date(it.date + "T00:00:00").toLocaleDateString("es-ES")}
                    {it.amount > 0 && (
                      <span className="ml-2 font-medium" style={{ color: "#4B3F3E" }}>
                        {it.amount.toFixed(2)} €
                      </span>
                    )}
                  </div>
                </div>

                {/* Status badge + action */}
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span
                    className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider"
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

                  <Button
                    asChild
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
                    <Link href={`/detalle/${it.id}`}>Ver</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}