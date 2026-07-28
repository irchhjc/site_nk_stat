"use client";

import * as React from "react";
import { StaggerGroup, StaggerItem } from "@/components/shared/fade-in";
import { FormationCard } from "@/components/formations/formation-card";
import { formationCategories, formations } from "@/data/formations";
import { cn } from "@/lib/utils";

export function FormationsGrid() {
  const [active, setActive] = React.useState<string>("Tous");

  const filtered =
    active === "Tous" ? formations : formations.filter((f) => f.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {formationCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              active === cat
                ? "border-gold bg-gold text-[#1a1200]"
                : "border-border text-muted-foreground hover:border-gold hover:text-gold"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <StaggerGroup
        key={active}
        className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((formation) => (
          <StaggerItem key={formation.slug}>
            <FormationCard formation={formation} />
          </StaggerItem>
        ))}
      </StaggerGroup>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-muted-foreground">
          Aucune formation dans cette catégorie pour le moment.
        </p>
      )}
    </div>
  );
}
