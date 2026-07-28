import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";
import type { Service } from "@/data/services";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <div
      id={service.slug}
      className="group scroll-mt-28 flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl hover:shadow-gold/5"
    >
      <div className="flex size-13 items-center justify-center rounded-xl bg-navy/10 text-navy transition-colors group-hover:bg-gold/15 group-hover:text-gold-dark dark:text-navy-light dark:group-hover:text-gold">
        <Icon className="size-6" />
      </div>
      <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
        {service.title}
      </h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">
        {service.description}
      </p>
      <ButtonLink
        href={`/contact?service=${service.slug}`}
        variant="ghost"
        className="mt-5 self-start px-0 text-gold-dark hover:bg-transparent hover:text-gold dark:text-gold"
      >
        Demander ce service <ArrowUpRight className="size-4" />
      </ButtonLink>
    </div>
  );
}
