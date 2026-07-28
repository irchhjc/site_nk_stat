import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export function Breadcrumb({
  items,
  variant = "default",
}: {
  items: { label: string; href?: string }[];
  variant?: "default" | "on-dark";
}) {
  const isOnDark = variant === "on-dark";
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "/" },
      ...items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: item.label,
        ...(item.href ? { item: item.href } : {}),
      })),
    ],
  };

  return (
    <nav
      aria-label="Fil d'Ariane"
      className={`flex items-center gap-1.5 text-sm ${isOnDark ? "text-white/60" : "text-muted-foreground"}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Link href="/" className={`flex items-center transition-colors ${isOnDark ? "hover:text-gold-light" : "hover:text-gold"}`}>
        <Home className="size-3.5" />
      </Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <ChevronRight className="size-3.5" />
          {item.href ? (
            <Link href={item.href} className={`transition-colors ${isOnDark ? "hover:text-gold-light" : "hover:text-gold"}`}>
              {item.label}
            </Link>
          ) : (
            <span className={isOnDark ? "text-white" : "text-foreground"}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
