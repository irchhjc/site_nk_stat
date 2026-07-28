import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";
import { CtaFinal } from "@/components/home/cta-final";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio",
  description:
    "Découvrez les projets réalisés par NK STAT CONSULTING : dashboards Power BI, modèles de machine learning, enquêtes statistiques et solutions d'IA générative.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Notre portfolio"
        title="Des résultats concrets, mesurés et documentés"
        description="Chaque mission est conduite avec un objectif clair : produire un impact mesurable pour nos clients. Voici quelques réalisations récentes."
        breadcrumbLabel="Portfolio"
      />

      <section className="section bg-background">
        <div className="section-inner">
          <PortfolioGrid />
        </div>
      </section>

      <CtaFinal />
    </>
  );
}
