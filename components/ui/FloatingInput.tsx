"use client";

import { forwardRef, useId } from "react";

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  /** Texto de ayuda persistente (input-helper-text rule) */
  hint?: string;
}

/**
 * Input con etiqueta flotante. La etiqueta es un <label> real asociado por id
 * (accesible), y "flota" cuando el campo tiene foco o valor. El placeholder " "
 * es lo que dispara el estado :placeholder-shown.
 */
export const FloatingInput = forwardRef<HTMLInputElement, Props>(function FloatingInput(
  { label, error, hint, id, className = "", required, ...props },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedBy = error ? `${inputId}-err` : hint ? `${inputId}-hint` : undefined;

  return (
    <div className="relative">
      <input
        ref={ref}
        id={inputId}
        placeholder=" "
        aria-invalid={!!error}
        aria-describedby={describedBy}
        required={required}
        className={`peer h-14 w-full rounded-card border bg-panel px-4 pt-4 text-foreground
          placeholder-transparent outline-none transition-colors
          focus:border-neon focus:shadow-neon-sm
          ${error ? "border-red-500/70" : "border-hair"} ${className}`}
        {...props}
      />
      <label
        htmlFor={inputId}
        className="pointer-events-none absolute left-4 top-2 text-xs text-muted transition-all
          peer-placeholder-shown:top-4 peer-placeholder-shown:text-base
          peer-focus:top-2 peer-focus:text-xs peer-focus:text-neon"
      >
        {label}
        {required && <span className="text-neon"> *</span>}
      </label>

      {error ? (
        <p id={`${inputId}-err`} role="alert" className="mt-1.5 text-sm text-red-400">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
});
