// Las 9 salas son solo marketing en la landing: NO se reservan por separado.
// GameOn es un circuito libre — el cliente reserva un turno y rota entre todas.
// `resourceId` apunta al appointment.resource en Odoo que aloja la imagen.

export type RoomSlug =
  | "arena"
  | "climb"
  | "grid"
  | "hoops"
  | "laser"
  | "push"
  | "hide"
  | "megagrid"
  | "flash";

export interface Room {
  slug: RoomSlug;
  name: string;
  tagline: string;
  /** appointment.resource en Odoo — solo se usa para servir la imagen. */
  resourceId: number;
  /** Tamaño en el bento grid: "lg" ocupa 2 columnas. */
  span: "sm" | "lg";
}

export const ROOMS: Room[] = [
  { slug: "arena", name: "Arena", tagline: "Combate por equipos en tiempo real.", resourceId: 1, span: "lg" },
  { slug: "climb", name: "Climb", tagline: "Muros interactivos que reaccionan a tu escalada.", resourceId: 2, span: "sm" },
  { slug: "grid", name: "Grid", tagline: "Reflejos puros sobre un piso de luz.", resourceId: 3, span: "sm" },
  { slug: "hoops", name: "Hoops", tagline: "Encestar nunca fue tan rápido.", resourceId: 4, span: "sm" },
  { slug: "laser", name: "Laser", tagline: "Atraviesa la red sin tocar un haz.", resourceId: 5, span: "lg" },
  { slug: "push", name: "Push", tagline: "Fuerza, ritmo y resistencia.", resourceId: 6, span: "sm" },
  { slug: "hide", name: "Hide", tagline: "Escóndete. Encuentra. Sobrevive.", resourceId: 7, span: "sm" },
  { slug: "megagrid", name: "MegaGrid", tagline: "El Grid, a escala masiva.", resourceId: 8, span: "lg" },
  { slug: "flash", name: "Flash", tagline: "Memoria y velocidad bajo presión.", resourceId: 9, span: "sm" },
];

// Reglas del circuito (una reserva = un grupo). Los topes reales los valida
// también Odoo; acá están para la UI.
export const CIRCUIT = {
  maxPerBooking: 5, // personas máximo por reserva
  slotsPerHour: 9, // reservas máximo por hora (capacity del recurso en Odoo)
} as const;
