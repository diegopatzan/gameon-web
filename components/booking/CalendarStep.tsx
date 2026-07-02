"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { useOdooBookings } from "@/hooks/useOdooBookings";
import type { DayStatus } from "@/services/odooApi";
import { dateKey, isPast, monthGrid, monthKey, monthLabel, WEEKDAYS } from "@/lib/date";

interface Props {
  selected: string | null;
  onSelect: (date: string) => void;
}

const DOT: Record<DayStatus, string> = {
  available: "bg-neon",
  limited: "bg-amber-400",
  full: "bg-red-500",
  closed: "bg-hair",
};

export function CalendarStep({ selected, onSelect }: Props) {
  const { getAvailability, availabilityState } = useOdooBookings();
  const [cursor, setCursor] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [status, setStatus] = useState<Record<string, DayStatus>>({});

  const cells = useMemo(
    () => monthGrid(cursor.getFullYear(), cursor.getMonth()),
    [cursor],
  );

  // Paso 1: al cargar (y al cambiar de mes) disparamos el GET de disponibilidad.
  useEffect(() => {
    let alive = true;
    getAvailability(monthKey(cursor)).then((res) => {
      if (!alive || !res) return;
      setStatus(Object.fromEntries(res.days.map((d) => [d.date, d.status])));
    });
    return () => {
      alive = false;
    };
  }, [cursor, getAvailability]);

  const shiftMonth = (delta: number) =>
    setCursor((c) => new Date(c.getFullYear(), c.getMonth() + delta, 1));

  const canGoBack = monthKey(cursor) > monthKey(new Date());

  return (
    <div className="rounded-card border border-hair bg-panel/40 p-5">
      <div className="mb-5 flex items-center justify-between">
        <button
          type="button"
          onClick={() => shiftMonth(-1)}
          disabled={!canGoBack}
          aria-label="Mes anterior"
          className="rounded-md p-2 text-muted transition-colors hover:text-foreground disabled:opacity-30 disabled:pointer-events-none"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold capitalize">{monthLabel(cursor)}</h3>
          {availabilityState.loading && (
            <Loader2 className="h-4 w-4 animate-spin text-neon" aria-label="Cargando" />
          )}
        </div>
        <button
          type="button"
          onClick={() => shiftMonth(1)}
          aria-label="Mes siguiente"
          className="rounded-md p-2 text-muted transition-colors hover:text-foreground"
        >
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>

      <div className="mb-2 grid grid-cols-7 gap-1 text-center text-xs text-muted">
        {WEEKDAYS.map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((date, i) => {
          if (!date) return <span key={i} />;
          const key = dateKey(date);
          const st = status[key];
          const disabled = isPast(date) || st === "full" || st === "closed";
          const isSelected = selected === key;

          return (
            <button
              key={i}
              type="button"
              onClick={() => !disabled && onSelect(key)}
              disabled={disabled}
              aria-pressed={isSelected}
              aria-label={`${date.getDate()} — ${st ?? "sin datos"}`}
              className={`relative flex aspect-square flex-col items-center justify-center rounded-md text-sm transition-colors
                ${isSelected ? "bg-neon font-semibold text-ink" : "text-foreground hover:bg-panel2"}
                ${disabled ? "cursor-not-allowed text-muted/40 line-through hover:bg-transparent" : ""}`}
            >
              <span className="tnum">{date.getDate()}</span>
              {st && !isSelected && (
                <span className={`mt-0.5 h-1 w-1 rounded-full ${DOT[st]}`} aria-hidden />
              )}
            </button>
          );
        })}
      </div>

      {availabilityState.error && (
        <p role="alert" className="mt-4 text-sm text-red-400">
          {availabilityState.error}
        </p>
      )}

      <Legend />
    </div>
  );
}

function Legend() {
  const items: [DayStatus, string][] = [
    ["available", "Disponible"],
    ["limited", "Pocos cupos"],
    ["full", "Lleno"],
  ];
  return (
    <div className="mt-5 flex flex-wrap gap-4 border-t border-hair pt-4 text-xs text-muted">
      {items.map(([s, label]) => (
        <span key={s} className="flex items-center gap-1.5">
          <span className={`h-2 w-2 rounded-full ${DOT[s]}`} aria-hidden />
          {label}
        </span>
      ))}
    </div>
  );
}
