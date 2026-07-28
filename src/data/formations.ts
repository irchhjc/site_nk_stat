export type Formation = {
  slug: string;
  title: string;
  category: string;
  description: string;
  level: "Débutant" | "Intermédiaire" | "Avancé";
  duration: string;
  price: number; // en FCFA — modifiable
};

export const formationCategories = [
  "Tous",
  "Python",
  "R",
  "Power BI",
  "Machine Learning",
  "Deep Learning",
  "Économétrie",
  "Statistiques",
  "SQL",
  "Excel",
  "IA Générative",
] as const;

export const formations: Formation[] = [
  {
    slug: "python-pour-la-data-science",
    title: "Python pour la Data Science",
    category: "Python",
    description:
      "Manipulation de données avec pandas, visualisation et introduction à la modélisation prédictive en Python.",
    level: "Débutant",
    duration: "5 jours",
    price: 250000,
  },
  {
    slug: "r-analyse-statistique",
    title: "R pour l'analyse statistique",
    category: "R",
    description:
      "Maîtrise de R et du tidyverse pour l'analyse de données, les tests statistiques et le reporting reproductible.",
    level: "Débutant",
    duration: "4 jours",
    price: 220000,
  },
  {
    slug: "power-bi-tableaux-de-bord",
    title: "Power BI : conception de tableaux de bord",
    category: "Power BI",
    description:
      "De la modélisation des données DAX à la publication de dashboards interactifs orientés décision.",
    level: "Intermédiaire",
    duration: "3 jours",
    price: 200000,
  },
  {
    slug: "machine-learning-fondamentaux",
    title: "Machine Learning : fondamentaux",
    category: "Machine Learning",
    description:
      "Régression, classification, arbres de décision et évaluation de modèles avec scikit-learn.",
    level: "Intermédiaire",
    duration: "6 jours",
    price: 350000,
  },
  {
    slug: "deep-learning-reseaux-neurones",
    title: "Deep Learning : réseaux de neurones",
    category: "Deep Learning",
    description:
      "Introduction aux réseaux de neurones profonds avec TensorFlow/PyTorch pour la vision et le texte.",
    level: "Avancé",
    duration: "6 jours",
    price: 400000,
  },
  {
    slug: "econometrie-appliquee",
    title: "Économétrie appliquée",
    category: "Économétrie",
    description:
      "Modèles de régression, panel data et évaluation d'impact pour l'analyse économique et sociale.",
    level: "Avancé",
    duration: "5 jours",
    price: 300000,
  },
  {
    slug: "statistiques-inferentielles",
    title: "Statistiques inférentielles",
    category: "Statistiques",
    description:
      "Tests d'hypothèses, intervalles de confiance et échantillonnage pour des analyses rigoureuses.",
    level: "Débutant",
    duration: "3 jours",
    price: 180000,
  },
  {
    slug: "sql-pour-analystes",
    title: "SQL pour analystes de données",
    category: "SQL",
    description:
      "Requêtes avancées, jointures et optimisation pour l'exploitation de bases de données relationnelles.",
    level: "Débutant",
    duration: "3 jours",
    price: 150000,
  },
  {
    slug: "excel-analyse-de-donnees",
    title: "Excel avancé pour l'analyse de données",
    category: "Excel",
    description:
      "Tableaux croisés dynamiques, Power Query et fonctions avancées pour l'analyse métier.",
    level: "Débutant",
    duration: "2 jours",
    price: 120000,
  },
  {
    slug: "ia-generative-entreprise",
    title: "IA Générative en entreprise",
    category: "IA Générative",
    description:
      "Usage stratégique des LLM, prompt engineering et automatisation de contenus avec l'IA générative.",
    level: "Intermédiaire",
    duration: "2 jours",
    price: 200000,
  },
];
