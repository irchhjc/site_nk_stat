"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { StaggerGroup, StaggerItem } from "@/components/shared/fade-in";
import { BlogCard } from "@/components/blog/blog-card";
import type { PostMeta } from "@/lib/blog";
import { cn } from "@/lib/utils";

export function BlogExplorer({
  posts,
  categories,
}: {
  posts: PostMeta[];
  categories: string[];
}) {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("Tous");

  const filtered = posts.filter((post) => {
    const matchesCategory = category === "Tous" || post.category === category;
    const matchesQuery =
      query.trim() === "" ||
      post.title.toLowerCase().includes(query.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(query.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));
    return matchesCategory && matchesQuery;
  });

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                category === cat
                  ? "border-gold bg-gold text-[#1a1200]"
                  : "border-border text-muted-foreground hover:border-gold hover:text-gold"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un article..."
            className="bg-background pl-9"
          />
        </div>
      </div>

      <StaggerGroup
        key={`${category}-${query}`}
        className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((post) => (
          <StaggerItem key={post.slug}>
            <BlogCard post={post} />
          </StaggerItem>
        ))}
      </StaggerGroup>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-muted-foreground">
          Aucun article ne correspond à votre recherche.
        </p>
      )}
    </div>
  );
}
