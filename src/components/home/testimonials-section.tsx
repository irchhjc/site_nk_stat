"use client";

import { Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/shared/fade-in";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section className="section bg-background">
      <div className="section-inner">
        <SectionHeading
          eyebrow="Avis clients"
          title="Ce que nos clients disent de notre collaboration"
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <div className="relative h-full rounded-2xl border border-border bg-card p-8">
                <Quote className="size-8 text-gold/40" />
                <p className="mt-4 text-base text-foreground/90">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <p className="font-heading font-semibold text-foreground">
                      {t.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {t.role} — {t.company}
                    </p>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="size-4 fill-gold text-gold" />
                    ))}
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
