"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { useOdooBookings } from "@/hooks/useOdooBookings";
import type { TimeSlot } from "@/services/odooApi";

interface Props {
  date: string;
  selected: string | null;
  onSelect: (time: string) => void;
}

export function TimeSlotStep({ date, selected, onSelect }: Props) {
  const { getSlots, slotsState } = useOdooBookings();
  const [slots, setSlots] = useState<TimeSlot[]>([]);

  useEffect(() => {
    let alive = true;
    getSlots(date).then((res) => {
      if (alive && res) setSlots(res.slots);
    });
    return () => {
      alive = false;
    };
  }, [date, getSlots]);

  if (slotsState.loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-muted">
        <Loader2 className="h-5 w-5 animate-spin text-neon" aria-hidden />
        Buscando horarios…
      </div>
    );
  }

  if (slotsState.error) {
    return (
      <p role="alert" className="py-16 text-center text-red-400">
        {slotsState.error}
      </p>
    );
  }

  if (!slots.length) {
    return <p className="py-16 text-center text-muted">No hay horarios para este día.</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {slots.map((slot) => {
        const full = slot.status === "full" || slot.available <= 0;
        const isSelected = selected === slot.time;
        return (
          <button
            key={slot.time}
            type="button"
            disabled={full}
            onClick={() => onSelect(slot.time)}
            aria-pressed={isSelected}
            className={`flex flex-col items-start rounded-card border px-4 py-3 text-left transition-colors
              ${isSelected ? "border-neon bg-neon/10 shadow-neon-sm" : "border-hair bg-panel hover:border-neon/50"}
              ${full ? "cursor-not-allowed opacity-50 hover:border-hair" : ""}`}
          >
            <span className="tnum text-lg font-semibold">{slot.time}</span>
            <span
              className={`mt-0.5 text-xs ${
                full
                  ? "text-red-400"
                  : slot.status === "limited"
                    ? "text-amber-400"
                    : "text-neon"
              }`}
            >
              {full ? "Agotado" : `${slot.available} disponibles`}
            </span>
          </button>
        );
      })}
    </div>
  );
}
