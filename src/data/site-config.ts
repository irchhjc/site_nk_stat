export const siteConfig = {
  name: "NK STAT CONSULTING",
  shortName: "NK STAT",
  tagline: "L'excellence de la donnée au service de votre décision",
  description:
    "Cabinet de conseil en Data Science, Intelligence Artificielle, Statistiques et Business Intelligence. NK STAT CONSULTING accompagne les entreprises et institutions dans leur transformation par la donnée.",
  url: "https://www.nkstatconsulting.com",
  locale: "fr_FR",
  themeColor: {
    navy: "#082C6C",
    gold: "#C89A2B",
  },
  contact: {
    email: "nk.stat.consulting@gmail.com",
    phone: "+225 00 00 00 00",
    phoneDisplay: "+225 00 00 00 00",
    address: "Abidjan, Côte d'Ivoire",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63082.0!2d-4.0083!3d5.3599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAbidjan!5e0!3m2!1sfr!2sci",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/nk-stat-consulting",
    github: "https://github.com/nk-stat-consulting",
    facebook: "https://www.facebook.com/nkstatconsulting",
    whatsapp: "https://wa.me/2250000000000",
  },
} as const;

export type SiteConfig = typeof siteConfig;
