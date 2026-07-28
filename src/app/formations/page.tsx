import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { FormationsGrid } from "@/components/formations/formations-grid";
import { CtaFinal } from "@/components/home/cta-final";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Formations",
  description:
    "Formations professionnelles en Python, R, Power BI, Machine Learning, Deep Learning, Économétrie, Statistiques, SQL, Excel et IA Générative avec NK STAT CONSULTING.",
  path: "/formations",
});

export default function FormationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos formations"
        title="Faites monter vos équipes en compétences data"
        description="Des parcours pratiques et sur-mesure, animés par nos experts, pour maîtriser les outils et méthodes qui font la différence."
        breadcrumbLabel="Formations"
      />

      <section className="section bg-background">
        <div className="section-inner">
          <FormationsGrid />
        </div>
      </section>

      <CtaFinal />
    </>
  );
}
