import { Accordion, type AccordionItem } from "@/components/ui/Accordion";

const FAQS: AccordionItem[] = [
  {
    q: "¿Cómo hago una reserva?",
    a: "Escanea nuestro código QR o visita nuestra página web, elige una fecha y horario, ingresa tu nombre, teléfono y correo, y confirma. Toma menos de un minuto.",
  },
  {
    q: "¿Cuántas personas puedo llevar?",
    a: "Cada reserva permite hasta 6 asistentes. Solo selecciona el número de personas al completar tu reserva.",
  },
  {
    q: "¿Cuantas reservas se permiten por horario?",
    a: "La capacidad puede variar segun el dia de la semana. Los espacios disponibles se muestran al elegir fecha y horario.",
  },
  {
    q: "¿Cuáles son los horarios disponibles?",
    a: "Lunes a jueves: 2:00 PM – 7:00 PM. Viernes, sábado y domingo: 10:00 AM – 10:00 PM.",
  },
  {
    q: "¿Recibire una confirmación de mi reserva?",
    a: "Sí. Una vez confirmada tu reserva, recibirás una confirmación por correo electrónico y/o SMS con todos los detalles de tu cita.",
  },
  {
    q: "¿Puedo reservar el mismo horario 2 veces?",
    a: "No — cada correo electrónico solo puede tener una reserva por horario. Si necesitas hacer cambios, contáctanos directamente."
  },
  {
    q: "¿Como cancelo o reprogramo mi reserva?",
    a: "Para cancelar o reprogramar tu cita, contáctanos directamente por WhatsApp, Instagram o Facebook. Te atenderemos lo antes posible."
  },
  {
    q: "Tiene algun costo la reserva?",
    a: "La reserva es completamente gratuita. Cualquier tarifa aplicable te será comunicada con anticipación a tu visita."
  }
];

export function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-5 py-24 md:py-32">
      <div className="mb-12 text-center">
        <p className="font-accent text-sm uppercase tracking-widest text-neon">FAQ</p>
        <h2 className="mt-3 text-4xl font-bold font-display tracking-tight md:text-5xl">Preguntas frecuentes</h2>
      </div>
      <Accordion items={FAQS} />
    </section>
  );
}
