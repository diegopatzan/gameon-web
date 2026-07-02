"use client";

import { useCallback, useState } from "react";
import { postJson, ApiError } from "@/lib/client";
import type {
  MonthAvailabilityResponse,
  DaySlotsResponse,
  CreateBookingInput,
  CreateBookingResponse,
  SubmitReleaseInput,
  SubmitReleaseResponse,
} from "@/services/odooApi"; // import type → se borra en compilación, no arrastra `server-only`

interface AsyncState {
  loading: boolean;
  error: string | null;
}

const idle: AsyncState = { loading: false, error: null };

/**
 * Hook central de reservas. Expone acciones asíncronas tipadas contra los
 * Route Handlers, cada una con su propio estado de carga/error para que la UI
 * pueda mostrar spinners y mensajes de aforo de forma elegante.
 */
export function useOdooBookings() {
  const [availabilityState, setAvailabilityState] = useState<AsyncState>(idle);
  const [slotsState, setSlotsState] = useState<AsyncState>(idle);
  const [bookingState, setBookingState] = useState<AsyncState>(idle);
  const [releaseState, setReleaseState] = useState<AsyncState>(idle);

  function run<T>(
    setState: (s: AsyncState) => void,
    work: () => Promise<T>,
  ): Promise<T | null> {
    setState({ loading: true, error: null });
    return work()
      .then((res) => {
        setState(idle);
        return res;
      })
      .catch((err: unknown) => {
        const msg = err instanceof ApiError ? err.message : "Error de conexión.";
        setState({ loading: false, error: msg });
        return null;
      });
  }

  const getAvailability = useCallback(
    (month: string) =>
      run<MonthAvailabilityResponse>(setAvailabilityState, () =>
        postJson("/api/availability", { month }),
      ),
    [],
  );

  const getSlots = useCallback(
    (date: string) =>
      run<DaySlotsResponse>(setSlotsState, () => postJson("/api/slots", { date })),
    [],
  );

  const submitBooking = useCallback(
    (input: CreateBookingInput) =>
      run<CreateBookingResponse>(setBookingState, () => postJson("/api/booking", input)),
    [],
  );

  const submitRelease = useCallback(
    (input: SubmitReleaseInput) =>
      run<SubmitReleaseResponse>(setReleaseState, () => postJson("/api/release", input)),
    [],
  );

  return {
    getAvailability,
    getSlots,
    submitBooking,
    submitRelease,
    availabilityState,
    slotsState,
    bookingState,
    releaseState,
  };
}
