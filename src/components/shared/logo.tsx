import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("h-9 w-9", className)}
      role="img"
      aria-label="NK STAT CONSULTING"
    >
      <defs>
        <linearGradient id="nkGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--gold-light)" />
          <stop offset="100%" stopColor="var(--gold-dark)" />
        </linearGradient>
        <linearGradient id="nkNavy" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--navy-dark)" />
          <stop offset="100%" stopColor="var(--navy-light)" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="46" height="46" rx="12" fill="url(#nkNavy)" />
      <path
        d="M13 33V15h3.6l10.4 13.3V15H30v18h-3.6L16 19.6V33H13Z"
        fill="white"
      />
      <path d="M33 15h3v7.2L42.6 15H47l-8 9.2L47.4 33H43l-7-8.6V33h-3V15Z" fill="url(#nkGold)" />
    </svg>
  );
}

export function Logo({ className, iconOnly = false }: { className?: string; iconOnly?: boolean }) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2.5 group", className)}
      aria-label="NK STAT CONSULTING — Accueil"
    >
      <LogoMark className="transition-transform duration-300 group-hover:scale-105" />
      {!iconOnly && (
        <span className="flex flex-col leading-none">
          <span className="font-heading font-bold tracking-tight text-base text-foreground">
            NK STAT
          </span>
          <span className="text-[0.65rem] tracking-[0.25em] uppercase text-gold font-semibold">
            Consulting
          </span>
        </span>
      )}
    </Link>
  );
}
