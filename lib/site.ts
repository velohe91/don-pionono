/**
 * Datos de la marca. El teléfono visible es el que dio el negocio.
 * whatsappE164 es el mismo número en formato internacional, sin + ni espacios,
 * porque así lo exige https://wa.me/
 *
 * 7755 2233 tiene 8 dígitos. El 503 de abajo es el código de El Salvador:
 * cámbialo si el local está en otro país y vuelve a desplegar.
 * Guatemala 502 · Honduras 504 · Nicaragua 505 · Costa Rica 506
 * Panamá 507 · México 52 · España 34
 */
export const site = {
  name: "Don Pionono",
  tagline: "Pastelería, panadería y postres artesanales",
  description:
    "Don Pionono hornea pasteles, galletas, cupcakes y brownies en tandas pequeñas. Elige en la vitrina y pide por WhatsApp.",
  instagramHandle: "@donpionono",
  instagramUrl: "https://instagram.com/donpionono",
  phoneDisplay: "7755 2233",
  whatsappE164: "50377552233",
} as const;
