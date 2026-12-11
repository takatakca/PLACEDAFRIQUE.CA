import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { usePPP } from "@/context/ppp-store";
import { canonicalUrl, SITE_URL } from "@/config/site";
import { business } from "@/config/business";
import { openLocations } from "@/config/locations";

const TITLE_EN = "About | Place Afrique";
const TITLE_FR = "À propos | Place Afrique";
const DESC_EN =
  "Place Afrique: samosas, Jamaican patties, empanadas and grilled skewer plates in NDG and Saint-Léonard, Montréal.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE_EN },
      { name: "description", content: DESC_EN },
      { property: "og:title", content: TITLE_EN },
      { property: "og:description", content: DESC_EN },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl("/about") },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/about") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": canonicalUrl("/about"),
          url: canonicalUrl("/about"),
          name: TITLE_EN,
          description: DESC_EN,
          about: { "@type": "Organization", name: "Place Afrique", url: SITE_URL },
        }),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = usePPP();
  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <main className="pt-14 lg:pt-24">
        <section className="mx-auto max-w-[56rem] px-3 py-12 sm:px-6 lg:py-16">
          <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
            {t(TITLE_EN, TITLE_FR)}
          </p>
          <h1 className="mt-2 font-display text-4xl uppercase leading-[0.9] sm:text-6xl">
            Place Afrique
          </h1>
          <p className="mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
            {t(
              "Samosas, Jamaican patties and empanadas to snack on, and plates of two grilled skewers — chicken or pork — for a full meal. Cooked to order in two Montréal kitchens.",
              "Des samoussas, des pâtés jamaïcains et des empanadas pour grignoter, et des assiettes de deux brochettes grillées — poulet ou porc — pour un vrai repas. Cuisiné sur commande dans deux cuisines de Montréal.",
            )}
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {openLocations.map((l) => (
              <li key={l.id} className="border border-border p-4">
                <p className="flex items-center gap-2 font-display text-lg uppercase">
                  <MapPin className="size-4" aria-hidden /> {l.displayName}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {l.address}, {l.city}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">11:00 – 23:00</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex flex-wrap items-center gap-4 text-sm">
            <a href={business.phone.href} className="inline-flex items-center gap-2 underline">
              <Phone className="size-4" aria-hidden /> {business.phone.display}
            </a>
            <Link to="/menu" className="underline">
              {t("See the menu", "Voir le menu")}
            </Link>
          </p>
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
