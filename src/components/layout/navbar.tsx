"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/shared/button-link";
import { mainNav, servicesMegaMenu } from "@/data/nav";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [megaOpen, setMegaOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "glass-light shadow-sm py-2.5"
          : "bg-transparent py-4 md:py-5"
      )}
    >
      <nav className="section-inner flex items-center justify-between px-6 md:px-10 lg:px-16">
        <Logo />

        <ul className="hidden lg:flex items-center gap-1">
          {mainNav.map((item) => (
            <li
              key={item.href}
              className="relative"
              onMouseEnter={() => item.megaMenu && setMegaOpen(true)}
              onMouseLeave={() => item.megaMenu && setMegaOpen(false)}
            >
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-muted",
                  pathname === item.href ? "text-gold" : "text-foreground/85"
                )}
              >
                {item.label}
                {item.megaMenu && (
                  <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" />
                )}
              </Link>

              {item.megaMenu && (
                <AnimatePresence>
                  {megaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-1/2 top-full mt-2 w-[640px] -translate-x-1/2 rounded-2xl border border-border bg-popover p-6 shadow-2xl"
                    >
                      <div className="grid grid-cols-2 gap-6">
                        {servicesMegaMenu.map((group) => (
                          <div key={group.title}>
                            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-navy dark:text-gold">
                              <group.icon className="size-4" />
                              {group.title}
                            </div>
                            <ul className="space-y-1.5">
                              {group.items.map((link) => (
                                <li key={link.href}>
                                  <Link
                                    href={link.href}
                                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                  >
                                    {link.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="mt-5 flex items-center justify-between rounded-xl bg-gradient-brand p-4">
                        <p className="text-sm text-white/90">
                          Un besoin spécifique ? Discutons de votre projet.
                        </p>
                        <ButtonLink href="/contact" size="sm" variant="secondary">
                          Nous contacter <ArrowRight className="size-3.5" />
                        </ButtonLink>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-2">
          <ThemeToggle />
          <ButtonLink
            href="/contact"
            className="rounded-full bg-navy hover:bg-navy-light text-white"
          >
            Demander un devis <ArrowRight className="size-4" />
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            aria-label="Ouvrir le menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-t border-border bg-background"
          >
            <ul className="flex flex-col gap-1 p-4">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "block rounded-lg px-4 py-3 text-base font-medium",
                      pathname === item.href
                        ? "bg-muted text-gold"
                        : "text-foreground/85"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
