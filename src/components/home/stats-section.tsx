import { SectionHeading } from "@/components/shared/section-heading";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { StaggerGroup, StaggerItem } from "@/components/shared/fade-in";
import { stats } from "@/data/stats";

export function StatsSection() {
  return (
    <section className="section bg-gradient-brand text-white">
      <div className="section-inner">
        <SectionHeading
          eyebrow="Nos chiffres"
          title="Une expertise éprouvée, des résultats mesurables"
          className="[&_h2]:text-white [&_p]:text-white/70"
        />

        <StaggerGroup className="mt-14 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s) => (
            <StaggerItem key={s.label} className="text-center">
              <div className="font-heading text-4xl font-extrabold text-gradient-gold sm:text-5xl">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-3 text-sm text-white/70 sm:text-base">
                {s.label}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
