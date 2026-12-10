import { usePPP } from "@/context/ppp-store";
import { PPPLogo } from "@/components/brand/ppp-logo";

export function AroundHero() {
  const { t } = usePPP();
  return (
    <header className="flex flex-wrap items-center gap-5 border-b border-border pb-8">
      <PPPLogo variant="account" />
      <h1 className="font-display text-4xl uppercase leading-tight sm:text-6xl">
        {t(
          "Find Place Afrique online",
          "Retrouvez Place Afrique en ligne",
          "Encuentra Place Afrique en línea",
        )}
      </h1>
    </header>
  );
}
