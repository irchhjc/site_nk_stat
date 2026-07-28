import { Clock, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/shared/button-link";
import type { Formation } from "@/data/formations";

const levelColor: Record<Formation["level"], string> = {
  Débutant: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Intermédiaire: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  Avancé: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
};

export function FormationCard({ formation }: { formation: Formation }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl hover:shadow-gold/5">
      <div className="flex items-center justify-between">
        <Badge variant="secondary" className="bg-navy/10 text-navy dark:bg-gold/10 dark:text-gold">
          {formation.category}
        </Badge>
        <Badge variant="secondary" className={levelColor[formation.level]}>
          {formation.level}
        </Badge>
      </div>

      <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
        {formation.title}
      </h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">
        {formation.description}
      </p>

      <div className="mt-5 flex items-center gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Clock className="size-4 text-gold" /> {formation.duration}
        </span>
        <span className="flex items-center gap-1.5">
          <GraduationCap className="size-4 text-gold" /> Certifiant
        </span>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
        <span className="font-heading text-lg font-bold text-foreground">
          {formation.price.toLocaleString("fr-FR")}{" "}
          <span className="text-sm font-normal text-muted-foreground">FCFA</span>
        </span>
        <ButtonLink
          href={`/contact?formation=${formation.slug}`}
          className="bg-navy hover:bg-navy-light text-white"
        >
          S&apos;inscrire
        </ButtonLink>
      </div>
    </div>
  );
}
