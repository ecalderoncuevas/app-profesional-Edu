"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export function DetalleActions() {
    return (
        <div className="flex items-center gap-3 pt-2">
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
                className="hover:bg-[#332222] hover:text-white transition-colors gap-2"
            >
                <Link href="/listado">
                    <ArrowLeft className="w-4 h-4" />
                    Volver al listado
                </Link>
            </Button>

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
                onClick={() => alert("Cambiar estado (placeholder)")}
            >
                Cambiar estado
            </Button>
        </div>
    );
}
