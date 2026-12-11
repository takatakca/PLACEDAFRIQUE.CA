/**
 * Customer knowledge base + FAQ content for /support and /faq.
 *
 * Ground rules:
 * - Every fact traces to project config (business/locations/external-presence)
 *   or is written as a truthful "not confirmed yet" fallback.
 * - Nothing here repeats unverified legacy claims (24/7, exact loyalty rates,
 *   old cancellation windows, old phone numbers) as current fact.
 * - This file only describes content. It never calls a backend or AI model.
 */

import { business } from "@/config/business";
import { restaurantLocations } from "@/config/locations";

export type FaqCategory =
  | "ordering"
  | "delivery"
  | "pickup"
  | "payment"
  | "allergens"
  | "locations"
  | "account"
  | "gift-cards"
  | "franchise"
  | "careers"
  | "privacy";

export interface FaqEntry {
  id: string;
  category: FaqCategory;
  questionEn: string;
  questionFr: string;
  answerEn: string;
  answerFr: string;
  tags: string[];
  /** Optional cross-link CTA shown under the answer (e.g. open provider support). */
  ctaEn?: string;
  ctaFr?: string;
  ctaHref?: string;
  ctaExternal?: boolean;
}

export const faqCategories: { id: FaqCategory; labelEn: string; labelFr: string }[] = [
  { id: "ordering", labelEn: "Ordering", labelFr: "Commander" },
  { id: "delivery", labelEn: "Delivery", labelFr: "Livraison" },
  { id: "pickup", labelEn: "Pickup", labelFr: "Cueillette" },
  { id: "payment", labelEn: "Payment", labelFr: "Paiement" },
  { id: "allergens", labelEn: "Allergens & nutrition", labelFr: "Allergènes et nutrition" },
  { id: "locations", labelEn: "Locations", labelFr: "Emplacements" },
  { id: "account", labelEn: "Account & rewards", labelFr: "Compte et récompenses" },
  { id: "gift-cards", labelEn: "Gift cards", labelFr: "Cartes-cadeaux" },
  { id: "franchise", labelEn: "Franchise", labelFr: "Franchise" },
  { id: "careers", labelEn: "Careers", labelFr: "Carrières" },
  { id: "privacy", labelEn: "Privacy", labelFr: "Confidentialité" },
];

export const faqEntries: FaqEntry[] = [
  // Ordering
  {
    id: "how-to-order",
    category: "ordering",
    questionEn: "How do I order from Place Afrique?",
    questionFr: "Comment commander chez Place Afrique?",
    answerEn: `Pick your dishes from the menu. Call ${business.phone.display} and specify Notre-Dame-de-Grâce or Saint-Léonard to confirm availability and the total.`,
    answerFr: `Choisissez vos plats au menu. Appelez au ${business.phone.display} et précisez Notre-Dame-de-Grâce ou Saint-Léonard pour confirmer la disponibilité et le total.`,
    tags: ["order", "how to order", "start order"],
  },
  {
    id: "guest-order",
    category: "ordering",
    questionEn: "Can I order as a guest?",
    questionFr: "Puis-je commander comme invité?",
    answerEn: `Yes. You can browse the menu and order by phone without creating an account.`,
    answerFr: `Oui. Vous pouvez consulter le menu et commander par téléphone sans créer de compte.`,
    tags: ["guest", "account required"],
  },
  {
    id: "change-location",
    category: "ordering",
    questionEn: "How do I change my location?",
    questionFr: "Comment changer d'emplacement?",
    answerEn: `Open Locations to find both kitchens. For Saint-Léonard, call ${business.phone.display} and confirm the pickup address with the team.`,
    answerFr: `Consultez la page Emplacements pour trouver les deux cuisines. Pour Saint-Léonard, appelez au ${business.phone.display} et confirmez l’adresse de cueillette avec l’équipe.`,
    tags: ["location", "switch store", "change store"],
  },
  {
    id: "which-apps",
    category: "delivery",
    questionEn: "Which delivery apps can I use?",
    questionFr: "Quelles applications de livraison puis-je utiliser?",
    answerEn: `Check whether the app lists Place Afrique for your delivery address. Verify the kitchen address before ordering.`,
    answerFr: `Vérifiez si Place Afrique figure dans l’application pour votre adresse de livraison. Confirmez l’adresse de la cuisine avant de commander.`,
    tags: ["uber eats", "doordash", "skip", "delivery app", "third party"],
  },
  {
    id: "third-party-uber",
    category: "delivery",
    questionEn: "How do I get help with an Uber Eats order?",
    questionFr: "Comment obtenir de l'aide pour une commande Uber Eats?",
    answerEn:
      "If you placed your order on Uber Eats, Uber Eats owns that order — including refunds, courier issues and order status. Open Uber Eats support from your Uber Eats order history for the fastest help.",
    answerFr:
      "Si votre commande a été passée sur Uber Eats, c'est Uber Eats qui gère cette commande — remboursements, problèmes de livreur et statut inclus. Ouvrez le support Uber Eats depuis l'historique de vos commandes pour une aide rapide.",
    tags: ["uber eats support", "uber refund", "where is my order", "uber"],
  },
  {
    id: "third-party-doordash",
    category: "delivery",
    questionEn: "How do I get help with a DoorDash order?",
    questionFr: "Comment obtenir de l'aide pour une commande DoorDash?",
    answerEn:
      "Orders placed on DoorDash are handled by DoorDash, including refunds and delivery issues. Open DoorDash support from your DoorDash order history.",
    answerFr:
      "Les commandes passées sur DoorDash sont gérées par DoorDash, y compris les remboursements et les problèmes de livraison. Ouvrez le support DoorDash depuis votre historique de commandes.",
    tags: ["doordash support", "doordash refund", "where is my order", "doordash"],
  },
  {
    id: "third-party-skip",
    category: "delivery",
    questionEn: "How do I get help with a Skip order?",
    questionFr: "Comment obtenir de l'aide pour une commande Skip?",
    answerEn:
      "Orders placed on SkipTheDishes are handled by Skip, including refunds and delivery issues. Open Skip support from your Skip order history.",
    answerFr:
      "Les commandes passées sur SkipTheDishes sont gérées par Skip, y compris les remboursements et les problèmes de livraison. Ouvrez le support Skip depuis votre historique de commandes.",
    tags: ["skip support", "skip refund", "where is my order", "skipthedishes"],
  },
  {
    id: "direct-order-support",
    category: "ordering",
    questionEn: "Who do I contact about a Place Afrique Direct order?",
    questionFr: "Qui contacter pour une commande Place Afrique Direct?",
    answerEn: `Call ${business.phone.display} with your order number, the name on the order and the location.`,
    answerFr: `Appelez au ${business.phone.display} avec votre numéro de commande, le nom utilisé et la succursale concernée.`,
    tags: ["direct order", "direct order", "my order"],
  },
  {
    id: "pickup-how",
    category: "pickup",
    questionEn: "How does pickup work?",
    questionFr: "Comment fonctionne la cueillette?",
    answerEn: `Confirm your pickup address and time with the restaurant. Give the name on your order at the counter.`,
    answerFr: `Confirmez l’adresse et l’heure de cueillette avec le restaurant. Au comptoir, donnez le nom utilisé pour commander.`,
    tags: ["pickup", "takeout", "counter"],
  },
  {
    id: "delivery-how",
    category: "delivery",
    questionEn: "Do you deliver?",
    questionFr: "Livrez-vous?",
    answerEn: `Call the restaurant to check delivery to your postal code and ask about fees. For app orders, check the delivery options in the app.`,
    answerFr: `Appelez le restaurant pour vérifier si votre code postal est desservi et connaître les frais. Pour une commande par application, consultez les options de livraison dans celle-ci.`,
    tags: ["delivery", "delivery zone", "delivery radius"],
  },
  {
    id: "payment-methods",
    category: "payment",
    questionEn: "What payment methods do you accept?",
    questionFr: "Quels modes de paiement acceptez-vous?",
    answerEn: `For a phone order, confirm the payment options with the restaurant. For an app order, review the payment methods shown by the app.`,
    answerFr: `Au téléphone, confirmez les modes de paiement auprès du restaurant. Pour une commande par application, consultez les options affichées au paiement.`,
    tags: ["payment", "credit card", "pay"],
  },
  {
    id: "allergens-info",
    category: "allergens",
    questionEn: "Do you have allergen or nutrition information?",
    questionFr: "Avez-vous de l'information sur les allergènes ou la valeur nutritive?",
    answerEn:
      "Detailed allergen and nutrition information is not published on the menu yet. If you have a food allergy or dietary restriction, please call the restaurant location directly before ordering.",
    answerFr:
      "L'information détaillée sur les allergènes et la valeur nutritive n'est pas encore publiée sur le menu. En cas d'allergie alimentaire ou de restriction, veuillez appeler l'emplacement directement avant de commander.",
    tags: ["allergy", "allergen", "nutrition", "gluten", "dietary"],
  },
  {
    id: "locations-list",
    category: "locations",
    questionEn: "Where are Place Afrique locations?",
    questionFr: "Où se trouvent les emplacements Place Afrique?",
    answerEn: `Our Place Afrique kitchens are in ${restaurantLocations
      .filter((l) => l.lifecycleStatus === "open")
      .map((l) => l.neighborhood)
      .join(" and ")}. See the Locations section for addresses, phone numbers and directions.`,
    answerFr: `Les cuisines Place Afrique se trouvent à ${restaurantLocations
      .filter((l) => l.lifecycleStatus === "open")
      .map((l) => l.neighborhood)
      .join(" et ")}. Consultez la section Emplacements pour les adresses, numéros et itinéraires.`,
    tags: ["locations", "where", "address"],
  },
  {
    id: "account-why",
    category: "account",
    questionEn: "Can I create an account?",
    questionFr: "Puis-je créer un compte?",
    answerEn: `Online registration is closed. To find a receipt, open My orders in the browser you used to place the order.`,
    answerFr: `Les inscriptions en ligne sont fermées. Pour retrouver un reçu, ouvrez Mes commandes dans le navigateur utilisé pour commander.`,
    tags: ["account", "sign up", "why account"],
  },
  {
    id: "rewards-guest",
    category: "account",
    questionEn: "Can I earn rewards as a guest?",
    questionFr: "Puis-je accumuler des récompenses en tant qu'invité?",
    answerEn: `This site does not currently award loyalty points.`,
    answerFr: `Ce site n’accorde actuellement aucun point de fidélité.`,
    tags: ["rewards", "loyalty", "points", "guest"],
  },
  {
    id: "gift-cards-how",
    category: "gift-cards",
    questionEn: "How do gift cards work?",
    questionFr: "Comment fonctionnent les cartes-cadeaux?",
    answerEn: `Call ${business.phone.display} to check availability, a balance or where a card can be used. This site does not sell or issue gift cards.`,
    answerFr: `Appelez au ${business.phone.display} pour vérifier la disponibilité, le solde ou les lieux d’utilisation. Ce site ne vend ni ne délivre de cartes-cadeaux.`,
    tags: ["gift card", "gift certificate"],
  },
  {
    id: "franchise-info",
    category: "franchise",
    questionEn: "How do I ask about a Place Afrique franchise?",
    questionFr: "Comment me renseigner sur une franchise Place Afrique?",
    answerEn: `Under Contact, choose General / corporate, then Franchise. Include the neighbourhood you are considering and how we can reach you.`,
    answerFr: `Dans Contact, choisissez Général / corporatif, puis Franchise. Précisez le quartier qui vous intéresse et indiquez vos coordonnées.`,
    tags: ["franchise", "own a restaurant", "franchising"],
  },
  {
    id: "careers-apply",
    category: "careers",
    questionEn: "How do I apply for a job at Place Afrique?",
    questionFr: "Comment postuler pour un emploi chez Place Afrique?",
    answerEn:
      "Use the careers contact option to reach out about kitchen, counter or delivery roles. Mention the location you'd like to work at.",
    answerFr:
      "Utilisez l'option de contact carrières pour vous informer sur les postes en cuisine, au comptoir ou en livraison. Mentionnez l'emplacement souhaité.",
    tags: ["careers", "job", "apply", "hiring"],
  },
  {
    id: "privacy-data",
    category: "privacy",
    questionEn: "Who can answer a privacy question?",
    questionFr: "À qui poser une question sur mes renseignements personnels?",
    answerEn: `For questions about your personal information, write to ${business.email}. Do not include passwords or card details.`,
    answerFr: `Pour toute question sur vos renseignements personnels, écrivez à ${business.email}. N’incluez aucun mot de passe ni renseignement de carte bancaire.`,
    tags: ["privacy", "data", "personal information"],
  },
  {
    id: "track-ppp-order",
    category: "ordering",
    questionEn: "How do I track my Place Afrique order?",
    questionFr: "Comment suivre ma commande Place Afrique?",
    answerEn: `For a website order, open My orders in the same browser and select the receipt. For a phone order, call the restaurant. For a delivery app order, open the order history in that app.`,
    answerFr: `Pour une commande en ligne, ouvrez Mes commandes dans le même navigateur et choisissez le reçu. Pour une commande téléphonique, appelez le restaurant. Pour une commande par application, consultez l’historique de cette application.`,
    tags: ["track", "tracking", "where is my order", "status"],
    ctaEn: "Track an order",
    ctaFr: "Suivre une commande",
    ctaHref: "/track",
  },
  {
    id: "phone-order-how",
    category: "ordering",
    questionEn: "How do I order by phone?",
    questionFr: "Comment commander par téléphone?",
    answerEn: `Call ${business.phone.display}. Specify the location, the dishes and quantities, then confirm the total and timing.`,
    answerFr: `Appelez au ${business.phone.display}. Précisez la succursale, les plats et les quantités, puis confirmez le total et le délai.`,
    tags: ["phone order", "call to order", "order by phone"],
    ctaEn: "Find a location's number",
    ctaFr: "Trouver le numéro d'un emplacement",
    ctaHref: "/contact",
  },
  {
    id: "marketplace-vs-direct",
    category: "ordering",
    questionEn:
      "What's the difference between Place Afrique Direct and ordering through a delivery app?",
    questionFr:
      "Quelle est la différence entre Place Afrique Direct et une application de livraison?",
    answerEn:
      "Place Afrique Direct means you're ordering straight from this website or by phone — Place Afrique handles the whole order. Uber Eats, DoorDash and SkipTheDishes are separate marketplaces: they own the order, the courier and the refund process for anything placed through them.",
    answerFr:
      "Place Afrique Direct signifie que vous commandez directement sur ce site ou par téléphone — Place Afrique gère toute la commande. Uber Eats, DoorDash et SkipTheDishes sont des plateformes distinctes : elles gèrent la commande, le livreur et le remboursement pour tout ce qui y est commandé.",
    tags: ["marketplace", "direct order", "difference", "third party"],
  },
  {
    id: "refund-ppp-direct",
    category: "payment",
    questionEn: "How do I get a refund for a Place Afrique Direct order?",
    questionFr: "Comment obtenir un remboursement pour une commande Place Afrique Direct?",
    answerEn:
      "Call the location you ordered from with your order details. For a marketplace order (Uber Eats, DoorDash, Skip), the refund must be requested in that app — Place Afrique cannot issue a refund on an order it doesn't control.",
    answerFr:
      "Appelez l'emplacement où vous avez commandé avec les détails de votre commande. Pour une commande sur une plateforme (Uber Eats, DoorDash, Skip), le remboursement doit être demandé dans cette application — Place Afrique ne peut pas rembourser une commande qu'il ne contrôle pas.",
    tags: ["refund", "money back", "payment issue"],
  },
];

export function faqByCategory(category: FaqCategory) {
  return faqEntries.filter((f) => f.category === category);
}

export { comingSoonLocations, pastLocations } from "@/config/locations";
