import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/shared/fade-in";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/projects";

export function RealisationsPreview() {
  const featured = projects.slice(0, 3);

  return (
    <section className="section bg-muted/40">
      <div className="section-inner">
        <SectionHeading
          eyebrow="Nos réalisations"
          title="Des projets qui parlent d'eux-mêmes"
          description="Un aperçu de nos interventions récentes auprès d'entreprises, d'institutions et d'organisations non gouvernementales."
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featured.map((project) => (
            <StaggerItem key={project.slug}>
              <Link
                href="/portfolio"
                className="group block overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <Badge variant="secondary" className="bg-navy/10 text-navy dark:bg-gold/10 dark:text-gold">
                    {project.category}
                  </Badge>
                  <h3 className="mt-3 font-heading text-lg font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {project.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold-dark dark:text-gold">
                    Voir le projet
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-10 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold-dark dark:text-white dark:hover:text-gold transition-colors"
          >
            Voir tout le portfolio <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
