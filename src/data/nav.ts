import { BarChart3, Brain, LineChart, Workflow } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  megaMenu?: boolean;
};

export const mainNav: NavItem[] = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Services", href: "/services", megaMenu: true },
  { label: "Formations", href: "/formations" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const servicesMegaMenu = [
  {
    title: "Data Science & IA",
    icon: Brain,
    items: [
      { label: "Data Science", href: "/services#data-science" },
      { label: "Machine Learning", href: "/services#machine-learning" },
      { label: "IA Générative & LLM", href: "/services#ia-generative" },
      { label: "Chatbots IA", href: "/services#chatbots-ia" },
    ],
  },
  {
    title: "Statistiques & Enquêtes",
    icon: LineChart,
    items: [
      { label: "Analyse statistique", href: "/services#analyse-statistique" },
      { label: "Économétrie", href: "/services#econometrie" },
      { label: "Enquêtes & sondages", href: "/services#enquetes-sondages" },
      { label: "Questionnaires KoboToolbox", href: "/services#kobotoolbox" },
    ],
  },
  {
    title: "Business Intelligence",
    icon: BarChart3,
    items: [
      { label: "Business Intelligence", href: "/services#business-intelligence" },
      { label: "Power BI", href: "/services#power-bi" },
      { label: "Tableau", href: "/services#tableau" },
      { label: "Visualisation des données", href: "/services#visualisation" },
    ],
  },
  {
    title: "Data Engineering & Conseil",
    icon: Workflow,
    items: [
      { label: "Automatisation", href: "/services#automatisation" },
      { label: "Web Scraping", href: "/services#web-scraping" },
      { label: "Audit de données", href: "/services#audit-donnees" },
      { label: "Formation professionnelle", href: "/formations" },
    ],
  },
] as const;
