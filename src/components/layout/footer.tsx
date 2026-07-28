import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import {
  LinkedinIcon,
  GithubIcon,
  FacebookIcon,
  WhatsappIcon,
} from "@/components/shared/social-icons";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { siteConfig } from "@/data/site-config";

const footerLinks = {
  entreprise: [
    { label: "À propos", href: "/a-propos" },
    { label: "Services", href: "/services" },
    { label: "Formations", href: "/formations" },
    { label: "Portfolio", href: "/portfolio" },
  ],
  ressources: [
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    { label: "Data Science & ML", href: "/services#data-science" },
    { label: "Business Intelligence", href: "/services#business-intelligence" },
    { label: "Enquêtes & sondages", href: "/services#enquetes-sondages" },
    { label: "IA Générative", href: "/services#ia-generative" },
  ],
};

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-gradient-brand-soft">
      <div className="section-inner px-6 md:px-10 lg:px-16 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: LinkedinIcon, href: siteConfig.social.linkedin, label: "LinkedIn" },
                { icon: GithubIcon, href: siteConfig.social.github, label: "GitHub" },
                { icon: FacebookIcon, href: siteConfig.social.facebook, label: "Facebook" },
                { icon: WhatsappIcon, href: siteConfig.social.whatsapp, label: "WhatsApp" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold"
                >
                  <s.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-foreground">
              Entreprise
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.entreprise.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted-foreground hover:text-gold transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-foreground">
              Services clés
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.services.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted-foreground hover:text-gold transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-foreground">
              Restons en contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-gold" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-gold transition-colors break-all">
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-gold" />
                <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-gold transition-colors">
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-gold" />
                {siteConfig.contact.address}
              </li>
            </ul>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Tous droits réservés.
          </p>
          <p>Conçu avec expertise, pensé pour la performance.</p>
        </div>
      </div>
    </footer>
  );
}
