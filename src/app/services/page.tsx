import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/shared/fade-in";
import { ServiceCard } from "@/components/services/service-card";
import { CategoryQuickNav } from "@/components/services/category-quicknav";
import { CtaFinal } from "@/components/home/cta-final";
import { buildMetadata } from "@/lib/seo";
import { serviceCategories } from "@/data/services";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Data Science, Machine Learning, Business Intelligence, Statistiques, Économétrie, Enquêtes, Power BI, IA Générative : découvrez l'ensemble des services de NK STAT CONSULTING.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos services"
        title="Une expertise complète pour valoriser vos données"
        description="De la collecte à la décision, NK STAT CONSULTING met à votre disposition l'ensemble des compétences nécessaires à votre transformation data."
        breadcrumbLabel="Services"
      />

      <CategoryQuickNav />

      {serviceCategories.map((category, index) => (
        <section
          key={category.id}
          id={`cat-${category.id}`}
          className={`section scroll-mt-32 ${index % 2 === 1 ? "bg-muted/40" : "bg-background"}`}
        >
          <div className="section-inner">
            <SectionHeading
              eyebrow={`0${index + 1}`}
              title={category.label}
              align="left"
              className="mx-0"
            />
            <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {category.services.map((service) => (
                <StaggerItem key={service.slug}>
                  <ServiceCard service={service} />
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      ))}

      <CtaFinal />
    </>
  );
}
