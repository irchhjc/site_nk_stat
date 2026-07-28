import type { Metadata } from "next";
import { Target, Eye, HeartHandshake } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/shared/fade-in";
import { CtaFinal } from "@/components/home/cta-final";
import { buildMetadata } from "@/lib/seo";
import { methodologySteps, values } from "@/data/methodology";
import { team } from "@/data/team";

export const metadata: Metadata = buildMetadata({
  title: "À propos",
  description:
    "Découvrez NK STAT CONSULTING : notre vision, notre mission, nos valeurs, notre méthodologie et l'équipe d'experts qui accompagne votre transformation par la donnée.",
  path: "/a-propos",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos de nous"
        title="Un cabinet de conseil data au service de votre performance"
        description="NK STAT CONSULTING réunit des experts en statistiques, data science et intelligence artificielle pour transformer la donnée en avantage stratégique."
        breadcrumbLabel="À propos"
      />

      <section className="section bg-background">
        <div className="section-inner grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <FadeIn>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-dark dark:text-gold">
              Notre histoire
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Faire de la donnée un langage commun entre experts et décideurs
            </h2>
            <p className="mt-5 text-muted-foreground">
              NK STAT CONSULTING est né d&apos;une conviction : la donnée ne
              vaut que par les décisions qu&apos;elle permet d&apos;éclairer.
              Nous accompagnons entreprises, institutions publiques et
              organisations non gouvernementales dans la conception,
              l&apos;analyse et la valorisation de leurs données, avec la
              rigueur des statisticiens et le sens pratique des consultants de
              terrain.
            </p>
            <p className="mt-4 text-muted-foreground">
              De l&apos;enquête de terrain la plus modeste au déploiement
              d&apos;un modèle d&apos;intelligence artificielle à grande
              échelle, notre approche reste la même : comprendre en
              profondeur, mesurer avec rigueur, restituer avec clarté.
            </p>
          </FadeIn>

          <FadeIn delay={0.15} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-7">
              <Eye className="size-8 text-gold" />
              <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                Vision
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Devenir la référence du conseil en data science et
                intelligence artificielle pour les organisations qui veulent
                décider avec la donnée, pas seulement la collecter.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-7">
              <Target className="size-8 text-gold" />
              <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                Mission
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Fournir des analyses rigoureuses et des solutions data
                actionnables qui améliorent concrètement la prise de décision
                de nos clients.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-7 sm:col-span-2">
              <HeartHandshake className="size-8 text-gold" />
              <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                Engagement
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Chaque mission est conduite avec confidentialité, rigueur
                méthodologique et un objectif unique : la réussite durable de
                votre projet.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section bg-muted/40">
        <div className="section-inner">
          <SectionHeading
            eyebrow="Nos valeurs"
            title="Les principes qui guident chacune de nos missions"
          />
          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <StaggerItem key={value.title}>
                <div className="h-full rounded-2xl border border-border bg-card p-7">
                  <h3 className="font-heading text-lg font-semibold text-gold-dark dark:text-gold">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="section bg-background">
        <div className="section-inner">
          <SectionHeading
            eyebrow="Notre méthodologie"
            title="Une démarche structurée, du cadrage à l'impact"
            description="Chaque mission suit un processus rigoureux, garant de la qualité et de la pertinence de nos livrables."
          />

          <div className="relative mt-16">
            <div className="absolute left-6 top-0 hidden h-full w-px bg-border lg:block" />
            <StaggerGroup className="space-y-8 lg:space-y-10">
              {methodologySteps.map((step) => (
                <StaggerItem key={step.step} className="relative flex gap-6 lg:pl-0">
                  <div className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-brand font-heading text-sm font-bold text-gold-light">
                    {step.step}
                  </div>
                  <div className="rounded-2xl border border-border bg-card p-6 flex-1">
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      <section className="section bg-muted/40">
        <div className="section-inner">
          <SectionHeading
            eyebrow="Notre équipe"
            title="Des experts passionnés par la donnée"
            description="Une équipe pluridisciplinaire réunissant statisticiens, data scientists et experts sectoriels."
          />
          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <StaggerItem key={member.name}>
                <div className="rounded-2xl border border-border bg-card p-6 text-center">
                  <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-gradient-brand font-heading text-xl font-bold text-gold-light">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <h3 className="mt-4 font-heading font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-sm text-gold-dark dark:text-gold">{member.role}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{member.bio}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaFinal />
    </>
  );
}
