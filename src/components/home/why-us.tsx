import { Award, Gauge, ShieldCheck, Users } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/shared/fade-in";

const reasons = [
  {
    icon: Award,
    title: "Expertise pluridisciplinaire",
    description:
      "Statisticiens, data scientists et experts métier réunis pour des analyses rigoureuses et applicables.",
  },
  {
    icon: Gauge,
    title: "Résultats orientés impact",
    description:
      "Chaque livrable est pensé pour la décision : clair, actionnable, mesurable dans le temps.",
  },
  {
    icon: ShieldCheck,
    title: "Rigueur méthodologique",
    description:
      "Des standards scientifiques appliqués à chaque étape, de la collecte à la restitution.",
  },
  {
    icon: Users,
    title: "Accompagnement sur-mesure",
    description:
      "Une relation de proximité et des solutions adaptées à la maturité data de votre organisation.",
  },
];

export function WhyUs() {
  return (
    <section className="section bg-muted/40">
      <div className="section-inner">
        <SectionHeading
          eyebrow="Pourquoi nous choisir"
          title="Un partenaire data en qui les organisations ont confiance"
          description="Nous combinons excellence technique et sens du terrain pour transformer vos données en avantage concurrentiel durable."
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <StaggerItem key={reason.title}>
              <div className="h-full rounded-2xl border border-border bg-card p-7 text-center transition-shadow hover:shadow-lg">
                <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-gradient-brand text-gold-light">
                  <reason.icon className="size-7" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
