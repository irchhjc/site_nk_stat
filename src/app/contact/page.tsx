import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ContactForm } from "@/components/contact/contact-form";
import {
  LinkedinIcon,
  GithubIcon,
  FacebookIcon,
  WhatsappIcon,
} from "@/components/shared/social-icons";
import { FadeIn } from "@/components/shared/fade-in";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contactez NK STAT CONSULTING pour discuter de votre projet en data science, business intelligence, statistiques ou intelligence artificielle.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Parlons de votre projet"
        description="Une question, un besoin spécifique, un projet à cadrer ? Notre équipe vous répond sous 24 à 48 heures ouvrées."
        breadcrumbLabel="Contact"
      />

      <section className="section bg-background">
        <div className="section-inner grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
          <FadeIn className="rounded-2xl border border-border bg-card p-7 sm:p-10">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              Envoyez-nous un message
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Remplissez le formulaire ci-dessous, nous revenons vers vous
              rapidement.
            </p>
            <div className="mt-8">
              <Suspense fallback={null}>
                <ContactForm />
              </Suspense>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-7">
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Nos coordonnées
              </h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 size-4 shrink-0 text-gold" />
                  <a href={`mailto:${siteConfig.contact.email}`} className="text-muted-foreground hover:text-gold transition-colors break-all">
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 size-4 shrink-0 text-gold" />
                  <a href={`tel:${siteConfig.contact.phone}`} className="text-muted-foreground hover:text-gold transition-colors">
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                  <span className="text-muted-foreground">{siteConfig.contact.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 size-4 shrink-0 text-gold" />
                  <span className="text-muted-foreground">Lun - Ven, 8h - 18h</span>
                </li>
              </ul>

              <div className="mt-6 flex gap-3 border-t border-border pt-6">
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

            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                src={siteConfig.contact.mapsEmbedUrl}
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localisation NK STAT CONSULTING"
              />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
