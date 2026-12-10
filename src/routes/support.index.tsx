import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LifeBuoy, MapPin, MessageCircleQuestion, Phone } from "lucide-react";
import { AskPPP } from "@/components/support/ask-ppp";
import { SupportRouter } from "@/components/support/support-router";
import { usePPP } from "@/context/ppp-store";
import { restaurantLocations } from "@/config/locations";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/support/")({
  head: () => ({
    meta: [
      { title: "Support | Place Afrique" },
      {
        name: "description",
        content:
          "Trouvez qui joindre pour une commande Place Afrique passée au restaurant, par téléphone ou dans une application de livraison.",
      },
      { property: "og:title", content: "Place Afrique Support" },
      {
        property: "og:description",
        content:
          "Trouvez les coordonnées du restaurant et les réponses aux questions sur votre commande.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/support") }],
  }),
  component: SupportIndexPage,
});

function SupportIndexPage() {
  const { t } = usePPP();
  const routerRef = useRef<HTMLDivElement | null>(null);
  const openLocation = restaurantLocations.find((l) => l.lifecycleStatus === "open");

  return (
    <main className="pt-14 lg:pt-24">
      {/* Editorial hero — restaurant brand energy, not documentation software */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-card/60 to-background">
        <div className="mx-auto max-w-[80rem] px-3 py-10 sm:px-6 sm:py-16">
          <p className="flex items-center gap-1.5 font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
            <LifeBuoy className="h-3.5 w-3.5" />
            {t("Place Afrique support", "Support Place Afrique")}
          </p>
          <h1 className="mt-2 max-w-2xl font-display text-4xl uppercase leading-[0.9] sm:text-7xl">
            {t("How can we", "Comment pouvons-nous")}
            <br />
            <span className="text-flame">{t("help?", "vous aider?")}</span>
          </h1>
          <p className="mt-3 max-w-lg text-sm text-muted-foreground">
            {t(
              "Choose how you ordered and what happened to find the right contact. If you used a delivery app, open the order in that app and choose Help.",
              "Choisissez votre mode de commande et précisez le problème pour savoir qui joindre. Si vous avez utilisé une application de livraison, ouvrez votre commande dans l’application et sélectionnez Aide.",
            )}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                routerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="press-tap inline-flex items-center gap-2 bg-primary px-5 py-3 font-display text-sm uppercase tracking-widest text-primary-foreground focus-ppp"
            >
              {t("Start support", "Commencer")}
            </button>
            <Link
              to="/faq"
              className="press-tap inline-flex items-center gap-2 border border-border px-5 py-3 font-display text-sm uppercase tracking-widest hover:border-primary focus-ppp"
            >
              <MessageCircleQuestion className="h-4 w-4" />
              {t("Browse FAQ", "Voir la FAQ")}
            </Link>
            {openLocation?.phone && (
              <a
                href={`tel:${openLocation.phone.e164}`}
                className="press-tap inline-flex items-center gap-2 border border-border px-5 py-3 font-display text-sm uppercase tracking-widest hover:border-primary focus-ppp"
              >
                <Phone className="h-4 w-4" />
                {t("Call Place Afrique", "Appeler Place Afrique")}
              </a>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[80rem] gap-4 px-3 py-6 sm:px-6 sm:py-10 lg:grid-cols-2 lg:gap-6">
        <AskPPP
          onEscalate={() =>
            routerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
          }
        />
        <div ref={routerRef} className="scroll-mt-28">
          <SupportRouter />
        </div>
      </div>

      <section className="border-t border-border bg-card/40">
        <div className="mx-auto max-w-[80rem] px-3 py-6 sm:px-6 sm:py-10">
          <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
            {t("Good to know", "Bon à savoir")}
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="border border-border bg-background p-4">
              <p className="font-display text-sm uppercase leading-tight">
                {t("Place Afrique handles", "Place Afrique s'occupe de")}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {t(
                  "Direct and phone orders, questions about dishes, pickup and restaurant locations.",
                  "Les commandes directes et téléphoniques, les questions sur les plats, la cueillette et les succursales.",
                )}
              </p>
            </div>
            <div className="border border-border bg-background p-4">
              <p className="font-display text-sm uppercase leading-tight">
                {t("The marketplace handles", "La plateforme s'occupe de")}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {t(
                  "Order tracking, courier issues, cancellations and refunds for anything ordered on Uber Eats, DoorDash or SkipTheDishes.",
                  "Le suivi de commande, les problèmes de livreur, les annulations et les remboursements pour tout ce qui est commandé sur Uber Eats, DoorDash ou SkipTheDishes.",
                )}
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-accent underline focus-ppp"
          >
            <MapPin className="h-3.5 w-3.5" />
            {t("Find a location's phone number", "Trouver le numéro d'un emplacement")}
          </Link>
        </div>
      </section>
    </main>
  );
}
