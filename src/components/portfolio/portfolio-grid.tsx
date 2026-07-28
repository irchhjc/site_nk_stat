"use client";

import * as React from "react";
import { StaggerGroup, StaggerItem } from "@/components/shared/fade-in";
import { ProjectCard } from "@/components/portfolio/project-card";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

const categories = ["Tous", ...Array.from(new Set(projects.map((p) => p.category)))];

export function PortfolioGrid() {
  const [active, setActive] = React.useState("Tous");

  const filtered =
    active === "Tous" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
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
        className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((project) => (
          <StaggerItem key={project.slug}>
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  );
}
