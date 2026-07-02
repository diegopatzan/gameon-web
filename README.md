# GameOn — Landing + Reservas

Landing independiente (Next.js 14 App Router + Tailwind + Framer Motion) conectada
a Odoo 19.0 (Odoo.sh) vía controladores REST `@http.route` (`type='jsonrpc'`, `auth='public'`).

GameOn es un **circuito**: el cliente reserva un turno de 1 h (no una sala) y rota
entre las 9 salas. Tope: 5 personas por reserva y 9 reservas por hora.

## Correr

```bash
cp .env.local.example .env.local   # rellenar PLACEHOLDER
npm install
npm run dev
```

## Estructura

```
app/
  layout.tsx, globals.css, page.tsx        # landing
  reservar/page.tsx                        # flujo de reserva (3 pasos)
  deslinde/[bookingId]/page.tsx            # release form (QR, mobile-first)
  api/{availability,slots,booking,release}/route.ts  # proxy seguro → Odoo
components/{landing,booking,release,ui}/
hooks/useOdooBookings.ts                   # acciones async tipadas → /api/*
services/odooApi.ts                        # SOLO servidor: tipos + fetch a Odoo
lib/{client,date,route-helpers}.ts
data/rooms.ts
```

## Seguridad del token

El `ODOO_API_TOKEN` vive solo en el servidor. El navegador llama a los Route
Handlers (`/api/*`), que reenvían a Odoo con el header `Authorization: Bearer`.
`services/odooApi.ts` está marcado `import "server-only"` — nunca entra al bundle del cliente.

## Contrato que deben implementar los controladores Odoo

Todos POST, body JSON-RPC `{ jsonrpc, method:"call", params }`, respuesta `{ result }`.
Header requerido: `Authorization: Bearer <ODOO_API_TOKEN>`.

| Ruta Odoo                    | `params`                                                                    | `result`                                                                                         |
| ---------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `/api/gameon/availability` | `{ appointmentTypeId, month:"YYYY-MM" }`                                    | `{ month, days:[{date:"YYYY-MM-DD", status:"available\|limited\|full\|closed"}] }`                  |
| `/api/gameon/slots`        | `{ appointmentTypeId, date:"YYYY-MM-DD" }`                                  | `{ date, slots:[{time:"HH:mm", capacity, booked, available, status:"available\|limited\|full"}] }` |
| `/api/gameon/booking`      | `{ appointmentTypeId, date, time, attendees, customer:{name,phone,email} }` | `{ bookingId, reference, status:"confirmed\|pending" }`                                           |
| `/api/gameon/release`      | `{ bookingId, fullName, documentId, signatureBase64, acceptedAt }`          | `{ releaseId, status:"stored" }`                                                                 |

Modelo Odoo: módulo **Appointments**. `appointmentTypeId` = `appointment.type` (env
`ODOO_APPOINTMENT_TYPE_ID`, =1 en la BD actual). El controlador deriva el recurso
"Circuito" (único `appointment.resource` del tipo de cita); su `capacity` = nº de
reservas por hora. Las 9 salas de `data/rooms.ts` son solo marketing; su `resourceId`
se usa únicamente para servir la imagen (`/gameon/room/<id>/image`). Errores de negocio:
devolver `{ error: { data: { name:"...", message:"..." } } }` — el front lo muestra tal cual.