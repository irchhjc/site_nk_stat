import type { LucideIcon } from "lucide-react";
import {
  Brain,
  Cpu,
  Sparkles,
  MessageSquareText,
  LineChart,
  Sigma,
  ClipboardList,
  FileSpreadsheet,
  Target,
  BarChart3,
  AreaChart,
  Eye,
  FileCode2,
  Braces,
  Database,
  Workflow,
  Globe2,
  ShieldCheck,
  GraduationCap,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type ServiceCategory = {
  id: string;
  label: string;
  services: Service[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "data-science",
    label: "Data Science & IA",
    services: [
      {
        slug: "data-science",
        title: "Data Science",
        description:
          "Modélisation prédictive et exploration de vos données pour transformer l'information brute en décisions stratégiques.",
        icon: Brain,
      },
      {
        slug: "machine-learning",
        title: "Machine Learning",
        description:
          "Conception et déploiement de modèles d'apprentissage automatique adaptés à vos cas d'usage métier.",
        icon: Cpu,
      },
      {
        slug: "ia-generative",
        title: "IA Générative & LLM",
        description:
          "Intégration de grands modèles de langage pour automatiser la production de contenu et l'analyse documentaire.",
        icon: Sparkles,
      },
      {
        slug: "chatbots-ia",
        title: "Chatbots IA",
        description:
          "Développement d'assistants conversationnels intelligents pour votre relation client et vos processus internes.",
        icon: MessageSquareText,
      },
    ],
  },
  {
    id: "statistiques",
    label: "Statistiques & Enquêtes",
    services: [
      {
        slug: "analyse-statistique",
        title: "Analyse Statistique",
        description:
          "Traitement rigoureux de vos données quantitatives : tests d'hypothèses, corrélations, modèles explicatifs.",
        icon: Sigma,
      },
      {
        slug: "econometrie",
        title: "Économétrie",
        description:
          "Modélisation économétrique pour l'évaluation d'impact, la prévision et l'aide à la décision publique ou privée.",
        icon: LineChart,
      },
      {
        slug: "enquetes-sondages",
        title: "Enquêtes & Sondages",
        description:
          "Conception méthodologique, collecte terrain et exploitation d'enquêtes quantitatives et qualitatives.",
        icon: ClipboardList,
      },
      {
        slug: "kobotoolbox",
        title: "Conception de questionnaires KoboToolbox",
        description:
          "Construction de formulaires digitaux robustes sur KoboToolbox pour vos collectes de terrain.",
        icon: FileSpreadsheet,
      },
      {
        slug: "marketing-analytics",
        title: "Marketing Analytics",
        description:
          "Analyse de la performance marketing et comportementale pour optimiser vos investissements et votre ROI.",
        icon: Target,
      },
    ],
  },
  {
    id: "business-intelligence",
    label: "Business Intelligence",
    services: [
      {
        slug: "business-intelligence",
        title: "Business Intelligence",
        description:
          "Mise en place de systèmes décisionnels complets, du pipeline de données au tableau de bord exécutif.",
        icon: BarChart3,
      },
      {
        slug: "power-bi",
        title: "Power BI",
        description:
          "Conception de dashboards Power BI interactifs, connectés et pensés pour le pilotage en temps réel.",
        icon: AreaChart,
      },
      {
        slug: "tableau",
        title: "Tableau",
        description:
          "Visualisations avancées sur Tableau pour raconter vos données avec clarté et impact.",
        icon: AreaChart,
      },
      {
        slug: "visualisation",
        title: "Visualisation des données",
        description:
          "Data storytelling et design d'information pour rendre vos résultats immédiatement compréhensibles.",
        icon: Eye,
      },
    ],
  },
  {
    id: "outils-langages",
    label: "Outils & Langages",
    services: [
      {
        slug: "python",
        title: "Python",
        description:
          "Développement de pipelines data et de modèles analytiques robustes avec l'écosystème Python.",
        icon: FileCode2,
      },
      {
        slug: "r",
        title: "R",
        description:
          "Analyses statistiques avancées et visualisations reproductibles avec R et le tidyverse.",
        icon: Braces,
      },
      {
        slug: "sql",
        title: "SQL",
        description:
          "Modélisation de bases de données et requêtes optimisées pour l'exploitation fiable de vos données.",
        icon: Database,
      },
    ],
  },
  {
    id: "data-engineering",
    label: "Data Engineering & Conseil",
    services: [
      {
        slug: "automatisation",
        title: "Automatisation",
        description:
          "Automatisation de vos processus de traitement et de reporting pour gagner en temps et en fiabilité.",
        icon: Workflow,
      },
      {
        slug: "web-scraping",
        title: "Web Scraping",
        description:
          "Extraction structurée de données web à grande échelle pour alimenter vos analyses et veilles.",
        icon: Globe2,
      },
      {
        slug: "audit-donnees",
        title: "Audit de données",
        description:
          "Diagnostic complet de la qualité, de la gouvernance et de la maturité data de votre organisation.",
        icon: ShieldCheck,
      },
      {
        slug: "formation-professionnelle",
        title: "Formation professionnelle",
        description:
          "Montée en compétences de vos équipes sur les outils et méthodes data via nos parcours sur-mesure.",
        icon: GraduationCap,
      },
    ],
  },
];

export const allServices = serviceCategories.flatMap((c) => c.services);
