"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Activity } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section className="relative flex min-h-dvh items-center overflow-hidden bg-ink">
      {/* Texturas de fondo: grid sutil + halo neón */}
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-1/3 left-1/2 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full bg-neon/10 blur-[120px]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="inline-flex items-center gap-2 rounded-full border border-hair bg-panel/60 px-4 py-1.5 text-xs text-muted"
        >
          <Activity className="h-3.5 w-3.5 text-neon animate-pulse-neon" aria-hidden />
          Cardales de Cayalá · Guatemala
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.05 }}
          className="mt-6 max-w-4xl text-balance font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl md:text-7xl"
        >
          Salas interactivas diseñadas para{" "}
          <span className="text-neon text-glow">moverte</span>, competir y reír.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.12 }}
          className="mt-6 max-w-xl text-lg text-muted"
        >
          Nueve experiencias de alta tecnología donde el cuerpo es el control. Reserva tu
          sala, junta a tu equipo y entra al juego.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.2 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link href="/reservar" className="btn-neon group">
            Reservar ahora
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
          <a href="#salas" className="btn-ghost">
            Ver las salas
          </a>
        </motion.div>
      </div>
    </section>
  );
}
