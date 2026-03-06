import { HelpButton } from "@/components/help-button";

export function PageHeader({
  title,
  description,
  helpKey,
}: {
  title: string;
  description?: string;
  helpKey: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 pb-2">
      <div className="min-w-0">
        <h1
          className="font-bold tracking-tight"
          style={{
            fontSize: "1.5rem",
            color: "#332222",
            fontFamily: "Geist, sans-serif",
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
          }}
        >
          {title}
        </h1>
        {description ? (
          <p
            className="mt-1 text-sm"
            style={{ color: "#755E5E", fontFamily: "Geist, sans-serif" }}
          >
            {description}
          </p>
        ) : null}
      </div>
      <HelpButton helpKey={helpKey} />
    </div>
  );
}