import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";
import { FadeIn } from "@/components/shared/fade-in";

export function CtaFinal() {
  return (
    <section className="section">
      <div className="section-inner">
        <FadeIn className="relative overflow-hidden rounded-3xl bg-gradient-brand px-8 py-16 text-center text-white sm:px-16">
          <div className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/25 blur-[100px]" />
          <div className="relative">
            <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Prêt à transformer vos données en décisions ?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/75">
              Discutons de votre projet et découvrons ensemble comment NK STAT
              CONSULTING peut accélérer votre performance par la donnée.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <ButtonLink
                href="/contact"
                size="lg"
                className="rounded-full bg-gold text-[#1a1200] hover:bg-gold-light font-semibold"
              >
                Contactez-nous <ArrowRight className="size-4" />
              </ButtonLink>
              <ButtonLink
                href="/formations"
                size="lg"
                variant="outline"
                className="rounded-full border-white/25 bg-white/5 text-white hover:bg-white/10 hover:text-white"
              >
                Découvrir nos formations
              </ButtonLink>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
