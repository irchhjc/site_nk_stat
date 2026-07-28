import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/shared/fade-in";
import { allServices } from "@/data/services";

const featured = [
  "data-science",
  "machine-learning",
  "business-intelligence",
  "power-bi",
  "econometrie",
  "ia-generative",
  "enquetes-sondages",
  "formation-professionnelle",
];

export function ServicesPreview() {
  const services = featured
    .map((slug) => allServices.find((s) => s.slug === slug))
    .filter(Boolean);

  return (
    <section className="section bg-background">
      <div className="section-inner">
        <SectionHeading
          eyebrow="Nos expertises"
          title="Un accompagnement complet, de la donnée à la décision"
          description="De la collecte à la visualisation, en passant par la modélisation et l'intelligence artificielle, nous couvrons l'ensemble de la chaîne de valeur de la donnée."
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            if (!service) return null;
            const Icon = service.icon;
            return (
              <StaggerItem key={service.slug}>
                <Link
                  href={`/services#${service.slug}`}
                  className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl hover:shadow-gold/5"
                >
                  <div className="flex size-12 items-center justify-center rounded-xl bg-navy/10 text-navy transition-colors group-hover:bg-gold/15 group-hover:text-gold-dark dark:text-navy-light dark:group-hover:text-gold">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">
                    {service.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-gold-dark dark:text-gold">
                    En savoir plus
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold-dark dark:text-white dark:hover:text-gold transition-colors"
          >
            Voir tous nos services <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
