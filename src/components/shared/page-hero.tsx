import { Breadcrumb } from "@/components/shared/breadcrumb";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
}: {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-brand px-6 pb-20 pt-14 text-white md:px-10 lg:px-16">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute -top-32 right-10 h-72 w-72 rounded-full bg-gold/20 blur-[100px]" />
      <div className="section-inner relative">
        <Breadcrumb items={[{ label: breadcrumbLabel }]} variant="on-dark" />
        <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-light backdrop-blur">
          {eyebrow}
        </span>
        <h1 className="mt-5 max-w-2xl font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-xl text-lg text-white/75">{description}</p>
      </div>
    </section>
  );
}
