import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, Phone } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";
import { trackExternalOrder, trackProviderSelected } from "@/lib/analytics";
import { orderingChannels } from "@/config/external-presence";
import { business } from "@/config/business";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: "Track your order | Place Afrique" },
      {
        name: "description",
        content:
          "Retrouvez le reçu d’une commande en ligne, joignez le restaurant pour une commande téléphonique ou consultez votre application de livraison.",
      },
      { property: "og:title", content: "Track your Place Afrique order" },
      {
        property: "og:description",
        content: "Pick the way you ordered to find the right place to check its status.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/track") }],
  }),
  component: TrackPage,
});

type Provider = "ppp_direct" | "phone" | "uber_eats" | "doordash" | "skip" | null;

const trackingChannels = orderingChannels.filter((channel) => channel.trackingUrl);
const providerOptions = [
  { key: "ppp_direct" as const, en: "Place Afrique Direct", fr: "Place Afrique Direct" },
  { key: "phone" as const, en: "Phone", fr: "Téléphone" },
  ...trackingChannels.map((channel) => ({ key: channel.id, en: channel.name, fr: channel.name })),
];

function TrackPage() {
  const { t } = usePPP();
  const location = useSelectedRestaurantLocation();
  const [provider, setProvider] = useState<Provider>(null);
  const marketplace = trackingChannels.find((channel) => channel.id === provider);

  function choose(p: Exclude<Provider, null>) {
    setProvider(p);
    trackProviderSelected(p);
    if (p === "uber_eats" || p === "doordash" || p === "skip") {
      trackExternalOrder(p, location.id, "/track");
    }
  }

  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <main className="pt-14 lg:pt-24">
        <section className="border-b border-border bg-card/40">
          <div className="mx-auto max-w-[70rem] px-3 py-6 sm:px-6 sm:py-12">
            <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              {t("Order status", "État de la commande")}
            </p>
            <h1 className="mt-1 font-display text-4xl uppercase leading-none sm:text-7xl">
              {t("Track your order", "Suivre votre commande")}
            </h1>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">
              {t(
                "Tell us how you ordered and we'll point you to the right place to check its status.",
                "Dites-nous comment vous avez commandé et nous vous dirigerons au bon endroit pour vérifier son état.",
              )}
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-[70rem] px-3 py-6 sm:px-6 lg:py-12">
          <p className="mb-3 text-[0.65rem] font-bold uppercase tracking-[0.3em] text-muted-foreground">
            {t("How did you order?", "Comment avez-vous commandé?")}
          </p>
          <div className="flex flex-wrap gap-2">
            {providerOptions.map((p) => (
              <button
                key={p.key}
                type="button"
                aria-pressed={provider === p.key}
                onClick={() => choose(p.key)}
                className={`press-tap border px-3 py-3 text-center font-display text-sm uppercase leading-none focus-ppp ${
                  provider === p.key
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {t(p.en, p.fr)}
              </button>
            ))}
          </div>

          {provider === "ppp_direct" && (
            <div className="mt-8 border border-border p-5">
              <h2 className="font-display text-2xl uppercase leading-none">
                {t("Find your receipt", "Retrouver votre reçu")}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                {t(
                  "Open My orders in the browser you used to place the order. Select a receipt to check its status. If the order is missing, call the restaurant with your order number.",
                  "Ouvrez Mes commandes dans le navigateur utilisé pour commander. Sélectionnez un reçu pour voir l’état de la commande. Si elle n’apparaît pas, appelez le restaurant avec votre numéro de commande.",
                )}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Link
                  to="/orders"
                  className="press-tap inline-flex items-center bg-primary px-4 py-2.5 font-display text-sm uppercase leading-none text-primary-foreground focus-ppp"
                >
                  {t("My orders", "Mes commandes")}
                </Link>
                <a
                  href={business.phone.href}
                  className="press-tap inline-flex items-center gap-2 border border-border px-4 py-2.5 font-display focus-ppp"
                >
                  <Phone className="h-4 w-4" />
                  {business.phone.display}
                </a>
              </div>
            </div>
          )}

          {provider === "phone" && (
            <div className="mt-8 border border-border p-5">
              <h2 className="font-display text-2xl uppercase leading-none">
                {t("Look up a phone order", "Consulter une commande téléphonique")}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                {t(
                  "Call the restaurant and give the name on your order, the location and the time you called.",
                  "Appelez le restaurant et indiquez le nom de la commande, la succursale et l’heure de votre appel.",
                )}
              </p>
              <a
                href={business.phone.href}
                className="press-tap mt-5 inline-flex items-center border border-border px-4 py-2.5 font-display focus-ppp"
              >
                {business.phone.display}
              </a>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  to="/phone-order"
                  className="press-tap inline-flex items-center gap-2 border border-border px-4 py-2.5 font-display text-sm uppercase leading-none hover:border-primary focus-ppp"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  {t("Phone ordering info", "Infos pour commander par téléphone")}
                </Link>
              </div>
            </div>
          )}

          {marketplace && (
            <div className="mt-8 border border-border p-5">
              <h2 className="font-display text-2xl uppercase leading-none">
                {t("Tracked on ", "Suivie sur ")}
                {marketplace.name}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                {t(
                  `Orders placed on ${marketplace.name} are tracked entirely in that app or on its website — Place Afrique does not have access to live status for marketplace orders.`,
                  `Les commandes passées sur ${marketplace.name} sont suivies entièrement dans cette application ou sur son site — Place Afrique n'a pas accès à l'état en direct des commandes de plateformes tierces.`,
                )}
              </p>
              <a
                href={marketplace.trackingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackExternalOrder(marketplace.id, location.id, "/track")}
                className="press-tap mt-5 inline-flex items-center gap-2 border border-border px-4 py-2.5 font-display text-sm uppercase leading-none hover:border-primary focus-ppp"
              >
                {t(`Open ${marketplace.name} orders`, `Ouvrir les commandes ${marketplace.name}`)}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}

          {!provider && (
            <p className="mt-8 max-w-xl text-sm text-muted-foreground">
              {t(
                "For a delivery app order, open your order history in that app and select the order to track it.",
                "Pour une commande passée dans une application de livraison, ouvrez l’historique de cette application et sélectionnez votre commande.",
              )}
            </p>
          )}
        </div>
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}
