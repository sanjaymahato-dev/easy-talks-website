import { Award, CalendarDays, Clock, MapPin, MonitorPlay, Wallet } from "lucide-react";
import { programDetails } from "@/data/programs";
import { cn } from "@/lib/cn";

const facts = [
  { Icon: CalendarDays, label: "Duration", value: programDetails.duration },
  { Icon: MonitorPlay, label: "Mode", value: "Online and physical classes" },
  { Icon: MapPin, label: "Physical classes", value: programDetails.physicalLocations.join(" and ") },
  { Icon: Award, label: "Certificate", value: "Available on completion" },
  { Icon: Clock, label: "Training hours", value: programDetails.hours },
  { Icon: Wallet, label: "Fees and batch dates", value: programDetails.feesAndSchedule },
];

/** Shared, company-confirmed program facts. */
export function ProgramFacts({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const dark = tone === "dark";
  return (
    <dl className={cn("grid gap-px overflow-hidden rounded-2xl sm:grid-cols-2 lg:grid-cols-3", dark ? "bg-white/10" : "bg-line", className)}>
      {facts.map(({ Icon, label, value }) => (
        <div key={label} className={cn("flex gap-4 p-6", dark ? "bg-navy" : "bg-white")}>
          <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
          <div>
            <dt className={cn("text-xs font-semibold tracking-[0.14em] uppercase", dark ? "text-mist" : "text-muted")}>
              {label}
            </dt>
            <dd className={cn("mt-1 font-medium", dark ? "text-white" : "text-navy")}>{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}