"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ROOMS } from "@/data/rooms";
import { roomImage } from "@/lib/site";

export function RoomsBento() {
  return (
    <section id="salas" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 md:py-32">
      <div className="mb-12 max-w-2xl">
        <p className="font-accent text-sm uppercase tracking-widest text-neon">09 salas</p>
        <h2 className="mt-3 text-4xl font-bold font-display tracking-tight md:text-5xl">
          Elige tu campo de juego.
        </h2>
      </div>

      <div className="grid auto-rows-[200px] grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {ROOMS.map((room, i) => (
          <motion.div
            key={room.slug}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, ease: "easeOut", delay: (i % 4) * 0.04 }}
            className={room.span === "lg" ? "col-span-2" : "col-span-1"}
          >
            <Link
              href="/reservar"
              className="group relative flex h-full flex-col justify-end overflow-hidden rounded-card
                border border-hair bg-panel p-5 transition-colors duration-300
                hover:border-neon/50 focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-neon"
            >
              {/* Imagen de la sala (servida por Odoo) */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={roomImage(room.resourceId, room.span === "lg" ? 1024 : 512)}
                alt={room.name}
                loading="lazy"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-60
                  transition-[transform,opacity] duration-500 group-hover:scale-105 group-hover:opacity-80"
              />
              {/* Degradado para legibilidad del texto */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/10" />

              {/* Glow al hover */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-neon/0 blur-2xl transition-colors duration-500 group-hover:bg-neon/20" />

              <span className="absolute right-4 top-4 z-10 font-mono text-xs text-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <ArrowUpRight className="absolute right-4 top-9 z-10 h-5 w-5 text-muted opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neon group-hover:opacity-100" aria-hidden />

              <h3 className="relative z-10 text-2xl font-bold font-display tracking-tight transition-colors group-hover:text-neon">
                {room.name}
              </h3>
              <p className="relative z-10 mt-1 text-sm text-foreground/70">{room.tagline}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
