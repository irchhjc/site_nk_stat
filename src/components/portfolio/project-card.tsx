import Image from "next/image";
import { ArrowRight, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl hover:shadow-gold/5">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-7">
        <Badge variant="secondary" className="self-start bg-navy/10 text-navy dark:bg-gold/10 dark:text-gold">
          {project.category}
        </Badge>

        <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
          {project.title}
        </h3>
        <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">
          {project.client}
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="outline" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="mt-6 flex-1 space-y-3 rounded-xl bg-muted/50 p-4">
          {project.results.map((result) => (
            <div key={result.label} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <TrendingUp className="size-3.5 text-gold" />
                {result.label}
              </span>
              <span className="flex items-center gap-1.5 font-medium text-foreground">
                {result.before}
                <ArrowRight className="size-3.5 text-gold" />
                {result.after}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
