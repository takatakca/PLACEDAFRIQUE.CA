import { createFileRoute } from "@tanstack/react-router";
import { Gift } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { usePPP } from "@/context/ppp-store";
import { business } from "@/config/business";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/gift-cards")({
  head: () => ({
    meta: [
      { title: "Place Afrique Gift Cards | Notre-Dame-de-Grâce, Montréal" },
      {
        name: "description",
        content: "Contact Place Afrique about gift card availability, balances and redemption.",
      },
      { property: "og:title", content: "Place Afrique Gift Cards | NDG Montréal" },
      {
        property: "og:description",
        content: "Gift card enquiries at Place Afrique in Montréal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/gift-cards") }],
  }),
  component: GiftCards,
});

function GiftCards() {
  const { t } = usePPP();

  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <main className="mx-auto max-w-4xl px-3 pb-12 pt-24 sm:px-6 lg:pt-28">
        <section className="border border-border bg-card p-6 sm:p-10">
          <Gift aria-hidden="true" className="h-6 w-6 text-primary" />
          <h1 className="mt-3 font-display text-5xl uppercase leading-none sm:text-7xl">
            {t("Gift cards", "Cartes-cadeaux", "Tarjetas de regalo")}
          </h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            {t(
              "Call Place Afrique to ask about availability, check a card balance or confirm where you can use it.",
              "Appelez Place Afrique pour connaître les disponibilités, vérifier le solde d’une carte ou savoir où l’utiliser.",
              "Llama a Place Afrique para consultar la disponibilidad, el saldo de una tarjeta o dónde puedes usarla.",
            )}
          </p>
          <a
            href={business.phone.href}
            className="press-tap mt-6 inline-flex items-center gap-2 bg-primary px-5 py-3 font-display text-xl text-primary-foreground focus-ppp"
          >
            {t("Call", "Appeler", "Llamar")} {business.phone.display}
          </a>
        </section>
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}
