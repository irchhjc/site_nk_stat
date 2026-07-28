import { SectionHeading } from "@/components/shared/section-heading";
import { techStack } from "@/data/tech-stack";

export function TechStackSection() {
  const loop = [...techStack, ...techStack];

  return (
    <section className="section bg-background overflow-hidden">
      <div className="section-inner">
        <SectionHeading
          eyebrow="Technologies utilisées"
          title="Des outils reconnus, une exécution maîtrisée"
          description="Nous mobilisons un écosystème technique moderne pour garantir robustesse, scalabilité et interopérabilité de nos solutions."
        />
      </div>

      <div className="relative mt-14">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
        <div className="flex w-max animate-[marquee_32s_linear_infinite] gap-4">
          {loop.map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="flex items-center rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground/80 whitespace-nowrap"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
