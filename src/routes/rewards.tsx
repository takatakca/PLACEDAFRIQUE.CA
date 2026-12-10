import { createFileRoute, Link } from "@tanstack/react-router";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { usePPP } from "@/context/ppp-store";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/rewards")({
  head: () => ({
    meta: [
      { title: "Place Afrique Rewards | Place Afrique" },
      {
        name: "description",
        content: "Check the status of loyalty points at Place Afrique and browse the menu.",
      },
      { property: "og:title", content: "Place Afrique Rewards | Place Afrique" },
      {
        property: "og:description",
        content: "Information about loyalty points at Place Afrique.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl("/rewards") },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/rewards") }],
  }),
  component: RewardsPage,
});

function RewardsPage() {
  const { t } = usePPP();

  return (
    <div className="min-h-dvh bg-background pb-20 lg:pb-0">
      <PPPHeader />
      <main className="mx-auto max-w-[110rem] px-3 pt-24 sm:px-6 lg:pt-28">
        <section className="max-w-4xl border border-border bg-card p-6 sm:p-10">
          <p className="font-display text-xs uppercase tracking-[0.3em] text-accent">
            Place Afrique Rewards
          </p>
          <h1 className="mt-3 font-display text-5xl uppercase leading-[0.9] sm:text-7xl">
            {t("Loyalty points", "Points de fidélité", "Puntos de fidelidad")}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {t(
              "Place Afrique does not currently award loyalty points on this site.",
              "Place Afrique n’accorde actuellement aucun point de fidélité sur ce site.",
              "Place Afrique no otorga puntos de fidelidad en este sitio actualmente.",
            )}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/menu"
              className="press-tap bg-primary px-6 py-3 font-display text-xl uppercase leading-none text-primary-foreground focus-ppp"
            >
              {t("Browse the menu", "Voir le menu", "Ver el menú")}
            </Link>
            <Link
              to="/offers"
              className="press-tap border border-border px-6 py-3 font-display text-xl uppercase leading-none focus-ppp hover:border-primary"
            >
              {t("Current deals", "Offres en cours", "Ofertas actuales")}
            </Link>
          </div>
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
