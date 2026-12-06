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
import { orderingChannels } from "@/config/external-presence";
import { comingSoonLocations, openLocations, restaurantLocations } from "@/config/locations";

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

const marketplaceNames = orderingChannels.map((c) => c.name).join(", ");
const openNames = openLocations.map((l) => l.neighborhood).join(", ");
const soonNames = comingSoonLocations.map((l) => l.neighborhood).join(", ");

export const knowledgeFacts: KnowledgeFact[] = [
  // MENU
  {
    id: "menu-source",
    topic: "menu",
    en: `The Place Afrique menu covers samosas, Jamaican patties, empanadas, grilled skewer plates, sides and drinks. Prices shown on this site are the ${business.shortLocationName} menu prices.`,
    fr: `Le menu Place Afrique comprend samoussas, pâtés jamaïcains, empanadas, assiettes de brochettes, accompagnements et breuvages. Les prix affichés ici sont ceux du menu ${business.shortLocationName}.`,
    es: `El menú de Place Afrique incluye samosas, empanadas, patties jamaiquinos, platos de brochetas, acompañamientos y bebidas. Los precios mostrados son los del menú de ${business.shortLocationName}.`,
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
    en: `Place Afrique is open in ${openNames}. The ${business.shortLocationName} kitchen is at ${business.address.line1}, ${business.address.city}.`,
    fr: `Place Afrique est ouvert à ${openNames}. La cuisine ${business.shortLocationName} est au ${business.address.line1}, ${business.address.city}.`,
    es: `Place Afrique está abierto en ${openNames}. La cocina de ${business.shortLocationName} está en ${business.address.line1}, ${business.address.city}.`,
    href: "/locations",
    keywords: ["location", "address", "adresse", "sucursal", "direccion", "ndg", "somerled"],
    confidence: "confirmed",
  },
  {
    id: "locations-soon",
    topic: "locations",
    en: soonNames
      ? `More Place Afrique kitchens are on the way: ${soonNames}. They are not taking orders yet.`
      : "New Place Afrique kitchens are announced on the locations page as they open.",
    fr: soonNames
      ? `D'autres cuisines Place Afrique arrivent : ${soonNames}. Elles ne prennent pas encore de commandes.`
      : "Les nouvelles cuisines Place Afrique sont annoncées sur la page des emplacements.",
    es: soonNames
      ? `Vienen más cocinas Place Afrique: ${soonNames}. Todavía no reciben pedidos.`
      : "Las nuevas cocinas Place Afrique se anuncian en la página de sucursales.",
    href: "/locations",
    keywords: ["coming soon", "bientot", "proximamente", "new location"],
    confidence: "confirmed",
  },
  {
    id: "locations-count",
    topic: "locations",
    en: `${restaurantLocations.length} Place Afrique locations are listed on this site, including kitchens that are not open yet.`,
    fr: `${restaurantLocations.length} emplacements Place Afrique sont listés sur ce site, y compris ceux qui ne sont pas encore ouverts.`,
    es: `${restaurantLocations.length} sucursales Place Afrique aparecen en este sitio, incluidas las que aún no abren.`,
    href: "/locations",
    keywords: ["how many", "combien", "cuantas", "franchise locations"],
    confidence: "confirmed",
  },

  // ORDERING
  {
    id: "ordering-ways",
    topic: "ordering",
    en: `You can order on this site, by phone at ${business.phone.display}, in person, or through ${marketplaceNames}.`,
    fr: `Vous pouvez commander sur ce site, par téléphone au ${business.phone.display}, sur place, ou via ${marketplaceNames}.`,
    es: `Puedes pedir en este sitio, por teléfono al ${business.phone.display}, en persona o a través de ${marketplaceNames}.`,
    href: "/order",
    keywords: ["order", "commander", "pedir", "phone", "telephone", "telefono"],
    confidence: "confirmed",
  },
  {
    id: "ordering-guest",
    topic: "ordering",
    en: "You never need an account to order. Guest ordering works for pickup and delivery.",
    fr: "Vous n'avez jamais besoin d'un compte pour commander. La commande sans compte fonctionne pour la cueillette et la livraison.",
    es: "Nunca necesitas una cuenta para pedir. El pedido como invitado funciona para recoger y para entrega.",
    href: "/order",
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
    en: "A Place Afrique account keeps your preferred name, your saved addresses, your favourites and your communication choices in one place.",
    fr: "Un compte Place Afrique conserve votre nom d'usage, vos adresses, vos favoris et vos choix de communication au même endroit.",
    es: "Una cuenta Place Afrique guarda tu nombre preferido, tus direcciones, tus favoritos y tus preferencias de comunicación en un solo lugar.",
    href: "/account",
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
    en: "Place Afrique rewards are being built. No points are being counted yet, so nothing is being lost while you wait.",
    fr: "Les récompenses Place Afrique sont en préparation. Aucun point n'est comptabilisé pour l'instant, vous ne perdez donc rien.",
    es: "Las recompensas Place Afrique están en preparación. Todavía no se acumulan puntos, así que no pierdes nada mientras tanto.",
    href: "/account",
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
