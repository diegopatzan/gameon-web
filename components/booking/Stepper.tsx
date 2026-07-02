import { Check } from "lucide-react";

const STEPS = ["Fecha", "Horario", "Tus datos"];

export function Stepper({ current }: { current: number }) {
  return (
    <ol className="flex items-center gap-2" aria-label="Progreso de la reserva">
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={label} className="flex flex-1 items-center gap-2">
            <span
              aria-current={active ? "step" : undefined}
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition-colors
                ${done ? "border-neon bg-neon text-ink" : active ? "border-neon text-neon" : "border-hair text-muted"}`}
            >
              {done ? <Check className="h-4 w-4" aria-hidden /> : i + 1}
            </span>
            <span className={`hidden text-sm sm:block ${active ? "text-foreground" : "text-muted"}`}>
              {label}
            </span>
            {i < STEPS.length - 1 && (
              <span className={`h-px flex-1 ${done ? "bg-neon" : "bg-hair"}`} />
            )}
          </li>
        );
      })}
    </ol>
  );
}
