/**
 * Place Afrique KNOWLEDGE BASE
 *
 * A single structured, trilingual description of what Place Afrique can truthfully tell a
 * customer. It is deliberately data-only: no UI, no network calls, no model.
 *
 * Consumers today: the /help centre and the FAQ surfaces.
 * Consumers later: the website assistant, the phone assistant, support tooling
 * and TAKATAK integrations — they read this file instead of re-describing Place Afrique.
 *
 * Ground rules (same as src/data/support.ts):
 * - Every fact traces back to src/config/business.ts, src/config/locations.ts
 *   or src/config/external-presence.ts.
 * - When something is not confirmed, the entry says so. Nothing is invented.
 */

import { business } from "@/config/business";

import { openLocations } from "@/config/locations";

export type KnowledgeTopic =
  "menu" | "locations" | "ordering" | "delivery" | "support" | "account" | "loyalty" | "franchise";

export interface KnowledgeFact {
  id: string;
  topic: KnowledgeTopic;
  /** Short trilingual statement a human or an assistant can repeat verbatim. */
  en: string;
  fr: string;
  es: string;
  /** Where a customer can act on this fact, when a page or external URL exists. */
  href?: string;
  external?: boolean;
  /** Retrieval keywords across all three languages. */
  keywords: string[];
  /** "confirmed" = traceable to config. "unconfirmed" = must be said as unknown. */
  confidence: "confirmed" | "unconfirmed";
}

const kitchenAddresses = openLocations.map((l) => `${l.neighborhood} (${l.address})`).join(" · ");

export const knowledgeFacts: KnowledgeFact[] = [
  // MENU
  {
    id: "menu-source",
    topic: "menu",
    en: `The Place Afrique menu covers samosas, Jamaican patties, empanadas, grilled skewer plates, sides and drinks. Call to confirm the total for your location.`,
    fr: `Le menu Place Afrique comprend samoussas, pâtés jamaïcains, empanadas, assiettes de brochettes, accompagnements et breuvages. Appelez pour confirmer le total auprès de votre succursale.`,
    es: `El menú de Place Afrique incluye samosas, empanadas, patties jamaiquinos, platos de brochetas, acompañamientos y bebidas. Llama para confirmar el total con tu sucursal.`,
    href: "/menu",
    keywords: ["menu", "food", "carte", "comida", "precios", "prices", "prix"],
    confidence: "confirmed",
  },
  {
    id: "menu-allergens",
    topic: "menu",
    en: "Allergen and nutrition details are not published item by item. Call the restaurant before ordering if you have an allergy and the kitchen will tell you what is in a dish.",
    fr: "Les détails d'allergènes et de nutrition ne sont pas publiés article par article. Appelez le restaurant avant de commander en cas d'allergie et la cuisine vous dira ce que contient un plat.",
    es: "Los detalles de alérgenos y nutrición no se publican plato por plato. Llama al restaurante antes de pedir si tienes una alergia y la cocina te dirá qué lleva cada plato.",
    keywords: ["allergy", "allergene", "alergia", "gluten", "nutrition"],
    confidence: "unconfirmed",
  },

  // LOCATIONS
  {
    id: "locations-open",
    topic: "locations",
    en: `Find our Montréal kitchens at ${kitchenAddresses}. Call ${business.phone.display} to confirm today’s hours.`,
    fr: `Nos cuisines à Montréal se trouvent à ${kitchenAddresses}. Appelez au ${business.phone.display} pour confirmer les heures d’ouverture du jour.`,
    es: `Encuentra nuestras cocinas de Montreal en ${kitchenAddresses}. Llama al ${business.phone.display} para confirmar el horario de hoy.`,
    href: "/locations",
    keywords: ["location", "address", "adresse", "sucursal", "direccion", "ndg", "somerled"],
    confidence: "confirmed",
  },
  // ORDERING
  {
    id: "ordering-ways",
    topic: "ordering",
    en: `Call ${business.phone.display} to order. Specify the kitchen and confirm the total.`,
    fr: `Pour commander, appelez au ${business.phone.display}. Précisez la succursale et confirmez le total.`,
    es: `Para pedir, llama al ${business.phone.display}. Indica la sucursal y confirma el total.`,
    href: "/phone-order",
    keywords: ["order", "commander", "pedir", "phone", "telephone", "telefono"],
    confidence: "confirmed",
  },
  {
    id: "ordering-guest",
    topic: "ordering",
    en: `You can order by phone without an account.`,
    fr: `Aucun compte n’est requis pour commander par téléphone.`,
    es: `Puedes pedir por teléfono sin cuenta.`,
    href: "/phone-order",
    keywords: ["guest", "invite", "invitado", "account required"],
    confidence: "confirmed",
  },

  // DELIVERY
  {
    id: "delivery-owner",
    topic: "delivery",
    en: "Delivery placed on Uber Eats, DoorDash or Skip is carried out by that app. They assign the driver, hold the payment and handle refunds for those orders.",
    fr: "Une livraison passée sur Uber Eats, DoorDash ou Skip est effectuée par cette application. Elle attribue le livreur, détient le paiement et gère les remboursements.",
    es: "La entrega hecha en Uber Eats, DoorDash o Skip la realiza esa aplicación. Ellos asignan al repartidor, tienen el pago y gestionan los reembolsos.",
    href: "/help",
    keywords: ["delivery", "livraison", "entrega", "driver", "livreur", "repartidor", "refund"],
    confidence: "confirmed",
  },
  {
    id: "delivery-area",
    topic: "delivery",
    en: "Delivery range and fees depend on the app you order from and your address. The app shows both before you pay.",
    fr: "Le rayon et les frais de livraison dépendent de l'application utilisée et de votre adresse. L'application les affiche avant le paiement.",
    es: "El área y las tarifas de entrega dependen de la aplicación y de tu dirección. La aplicación te los muestra antes de pagar.",
    keywords: ["delivery fee", "zone", "frais", "tarifa", "area"],
    confidence: "unconfirmed",
  },

  // SUPPORT
  {
    id: "support-routing",
    topic: "support",
    en: `For a problem with an order, contact the place you ordered from. For anything about the restaurant itself, call Place Afrique at ${business.phone.display}.`,
    fr: `Pour un problème de commande, contactez l'endroit où vous avez commandé. Pour le restaurant lui-même, appelez Place Afrique au ${business.phone.display}.`,
    es: `Para un problema con un pedido, contacta el lugar donde pediste. Para el restaurante en sí, llama a Place Afrique al ${business.phone.display}.`,
    href: "/help",
    keywords: ["help", "support", "aide", "ayuda", "problem", "probleme", "problema"],
    confidence: "confirmed",
  },

  // ACCOUNT
  {
    id: "account-purpose",
    topic: "account",
    en: `You can browse the menu and order by phone without an account. For a website order, open My orders in the browser you used to place it.`,
    fr: `Vous pouvez consulter le menu et commander par téléphone sans compte. Pour retrouver une commande en ligne, ouvrez Mes commandes dans le navigateur utilisé pour commander.`,
    es: `Puedes consultar el menú y pedir por teléfono sin cuenta. Para encontrar un pedido en línea, abre Mis pedidos en el mismo navegador.`,
    href: "/orders",
    keywords: ["account", "compte", "cuenta", "profile", "profil", "perfil", "password"],
    confidence: "confirmed",
  },
  {
    id: "account-marketplace-history",
    topic: "account",
    en: "Orders placed on Uber Eats, DoorDash or Skip cannot appear in a Place Afrique account — that history belongs to those apps.",
    fr: "Les commandes passées sur Uber Eats, DoorDash ou Skip ne peuvent pas apparaître dans un compte Place Afrique — cet historique appartient à ces applications.",
    es: "Los pedidos hechos en Uber Eats, DoorDash o Skip no pueden aparecer en una cuenta Place Afrique — ese historial es de esas aplicaciones.",
    href: "/account",
    keywords: ["history", "historique", "historial", "past orders"],
    confidence: "confirmed",
  },

  // LOYALTY
  {
    id: "loyalty-status",
    topic: "loyalty",
    en: `This site does not currently award loyalty points.`,
    fr: `Ce site n’accorde actuellement aucun point de fidélité.`,
    es: `Actualmente este sitio no otorga puntos de fidelidad.`,
    href: "/rewards",
    keywords: ["rewards", "points", "recompenses", "recompensas", "loyalty", "fidelite"],
    confidence: "confirmed",
  },
];

export function factsForTopic(topic: KnowledgeTopic): KnowledgeFact[] {
  return knowledgeFacts.filter((f) => f.topic === topic);
}

/** Simple keyword retrieval — deterministic, so it can be tested and audited. */
export function findFacts(query: string, limit = 5): KnowledgeFact[] {
  const q = query
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  if (!q.trim()) return [];
  return knowledgeFacts
    .map((f) => ({
      f,
      score: f.keywords.reduce((n, k) => (q.includes(k) ? n + 1 : n), 0),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.f);
}
