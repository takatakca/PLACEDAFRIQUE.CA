import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { OrderSheet } from "@/components/layout/order-sheet";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { openLocations } from "@/config/locations";
import { pppSocials } from "@/components/home/follow-ppp";

import { usePPP } from "@/context/ppp-store";

import { orderingChannels } from "@/config/external-presence";
import { trackExternalOrder, trackSocialLink } from "@/lib/analytics";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/connect")({
  head: () => ({
    meta: [
      { title: "Place Afrique | NDG et Saint-Léonard, Montréal" },
      {
        name: "description",
        content:
          "Menu, coordonnées et itinéraires des cuisines Place Afrique à Notre-Dame-de-Grâce et à Saint-Léonard.",
      },
      { property: "og:title", content: "Find Place Afrique Online" },
      {
        property: "og:description",
        content: "Menu, adresses et téléphone de Place Afrique à Montréal.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl("/connect") },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/connect") }],
  }),
  component: ConnectPage,
});

function ConnectPage() {
  const { t } = usePPP();

  return (
    <div className="min-h-dvh bg-background pb-20 lg:pb-0">
      <PPPHeader />
      <main className="mx-auto max-w-[110rem] px-3 pt-24 sm:px-6 lg:pt-28">
        <h1 className="font-display text-[clamp(1.875rem,9vw,3rem)] uppercase leading-none sm:text-7xl">
          {t("Find Place Afrique", "Trouver Place Afrique")}{" "}
          <span className="text-flame">{t("online", "en ligne")}</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          {t(
            "Browse the NDG menu or call us. Tell us which kitchen you want before you order.",
            "Consultez le menu de NDG ou appelez-nous. Précisez la cuisine de votre choix avant de commander.",
          )}
        </p>

        <section className="mt-8">
          <h2 className="font-display text-3xl uppercase leading-none">
            {t("Order from NDG", "Commander à NDG")}
          </h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-4">
            <Link
              to="/order"
              className="press-tap cta-glow flex items-center justify-between gap-3 bg-primary p-5 font-display text-2xl uppercase leading-none text-primary-foreground focus-ppp"
            >
              {t("Choose your dishes", "Choisir vos plats")}
              <ArrowUpRight className="h-5 w-5" />
            </Link>
            {orderingChannels.map((c) => (
              <a
                key={c.id}
                href={c.orderingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackExternalOrder(c.id)}
                aria-label={c.labelEn}
                className="press-tap group flex flex-col justify-between gap-4 border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary focus-ppp"
              >
                <img
                  src={c.logo ?? ""}
                  alt={c.name}
                  className="h-9 w-auto self-start transition-transform group-hover:-translate-y-1"
                />
                <span className="flex items-center gap-1 font-display text-xl uppercase leading-none">
                  {c.name}
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            ))}
          </div>
        </section>

        {pppSocials.length > 0 && (
          <>
            <section className="mt-8">
              <h2 className="font-display text-3xl uppercase leading-none">
                {t("Social", "Réseaux")}
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {pppSocials.map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackSocialLink(s.id)}
                      aria-label={`Visit Place Afrique on ${s.name}`}
                      className="group inline-flex items-center gap-2 border border-border px-5 py-3 transition-transform duration-200 hover:scale-[1.08] hover:border-primary focus-ppp"
                    >
                      <s.Icon className="h-5 w-5 text-primary" />
                      <span className="font-display text-lg uppercase leading-none">{s.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {openLocations.map((loc) => (
            <section key={loc.id} className="border border-border bg-card p-5">
              <h2 className="font-display text-3xl uppercase leading-none">{loc.neighborhood}</h2>
              <p className="mt-3">
                {loc.address}, {loc.city} ({loc.province}) {loc.postalCode}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                {loc.phone && (
                  <a
                    href={`tel:${loc.phone.e164}`}
                    className="flex items-center gap-2 border border-border px-4 py-3 font-bold focus-ppp hover:border-primary"
                  >
                    <Phone aria-hidden className="h-4 w-4 text-primary" />
                    {loc.phone.display}
                  </a>
                )}
                {loc.google.directionsUrl && (
                  <a
                    href={loc.google.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 border border-border px-4 py-3 font-bold focus-ppp hover:border-primary"
                  >
                    <MapPin aria-hidden className="h-4 w-4 text-primary" />
                    {t(`Directions to ${loc.neighborhood}`, `Itinéraire vers ${loc.neighborhood}`)}
                  </a>
                )}
              </div>
            </section>
          ))}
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
