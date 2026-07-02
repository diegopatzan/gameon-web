// Datos del local.

export const ADDRESS = {
  short: "Centro Comercial Cardales de Cayalá, segundo nivel",
  full: "11 Avenida 18-03 Zona 16, Local 202, Segundo nivel, Ciudad de Guatemala 01016",
  local: "Local 202",
};


const MAPS_QUERY = encodeURIComponent(
  "GameOn, Centro Comercial Cardales de Cayalá, 11 Avenida 18-03 Zona 16, Guatemala",
);

export const LINKS = {
  googleMaps: `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`,
  googleMapsEmbed: `https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`,
  waze: `https://www.waze.com/ul?q=${MAPS_QUERY}&navigate=yes`,
  facebook: "https://www.facebook.com/gameon.guate",
  instagram: "https://www.instagram.com/gameon.guate",
};

// Host público de Odoo (no es secreto; sirve las imágenes de las salas).
const ODOO_URL =
  process.env.NEXT_PUBLIC_ODOO_BASE_URL ?? "https://octopusinnovations-game-on.odoo.com";

/** Imagen de una sala servida por la ruta pública del módulo gameon_booking_api. */
export function roomImage(resourceId: number, size: 512 | 1024 = 512): string {
  return `${ODOO_URL}/gameon/room/${resourceId}/image?size=${size}`;
}
