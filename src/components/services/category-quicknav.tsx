"use client";

import { serviceCategories } from "@/data/services";

export function CategoryQuickNav() {
  return (
    <div className="sticky top-[64px] z-30 -mx-6 border-b border-border bg-background/90 px-6 py-3 backdrop-blur md:top-[76px] md:-mx-10 md:px-10 lg:-mx-16 lg:px-16">
      <div className="section-inner flex gap-2 overflow-x-auto scrollbar-none">
        {serviceCategories.map((cat) => (
          <a
            key={cat.id}
            href={`#cat-${cat.id}`}
            className="shrink-0 rounded-full border border-border px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-gold hover:text-gold"
          >
            {cat.label}
          </a>
        ))}
      </div>
    </div>
  );
}
