export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  results: { label: string; before: string; after: string }[];
};

// Ajoutez un projet en ajoutant un nouvel objet à ce tableau — aucune autre
// modification n'est nécessaire, la page /portfolio se met à jour automatiquement.
export const projects: Project[] = [
  {
    slug: "dashboard-pilotage-agro-industriel",
    title: "Dashboard de pilotage pour un groupe agro-industriel",
    client: "Groupe Agro-Industriel",
    category: "Business Intelligence",
    description:
      "Conception d'un système décisionnel Power BI unifiant les données de production, logistique et ventes de 8 sites industriels.",
    technologies: ["Power BI", "SQL", "Python", "Azure"],
    image: "/images/portfolio/project-bi.svg",
    results: [
      { label: "Temps de reporting mensuel", before: "5 jours", after: "4 heures" },
      { label: "Visibilité multi-sites", before: "Partielle", after: "Temps réel" },
    ],
  },
  {
    slug: "modele-prediction-attrition-clients",
    title: "Modèle de prédiction de l'attrition client",
    client: "FinTech Régionale",
    category: "Machine Learning",
    description:
      "Développement d'un modèle de machine learning identifiant les clients à risque de départ pour cibler les actions de rétention.",
    technologies: ["Python", "scikit-learn", "SQL"],
    image: "/images/portfolio/project-ml.svg",
    results: [
      { label: "Taux d'attrition", before: "14 %", after: "9 %" },
      { label: "Précision du modèle", before: "—", after: "87 %" },
    ],
  },
  {
    slug: "enquete-nationale-conditions-vie",
    title: "Enquête nationale sur les conditions de vie",
    client: "ONG Développement & Territoires",
    category: "Enquêtes & Statistiques",
    description:
      "Conception méthodologique, digitalisation via KoboToolbox et analyse statistique d'une enquête menée auprès de 5 000 ménages.",
    technologies: ["KoboToolbox", "R", "Statistiques"],
    image: "/images/portfolio/project-survey.svg",
    results: [
      { label: "Ménages enquêtés", before: "Papier", after: "5 000 (digital)" },
      { label: "Délai de traitement", before: "3 mois", after: "3 semaines" },
    ],
  },
  {
    slug: "evaluation-impact-programme-social",
    title: "Évaluation d'impact d'un programme social",
    client: "Cabinet d'Études Économiques",
    category: "Économétrie",
    description:
      "Modélisation économétrique en panel pour mesurer l'impact d'un programme de subvention agricole sur le revenu des ménages.",
    technologies: ["R", "Stata", "Économétrie"],
    image: "/images/portfolio/project-econ.svg",
    results: [
      { label: "Effet mesuré sur le revenu", before: "Non quantifié", after: "+18 %" },
      { label: "Robustesse méthodologique", before: "—", after: "Validée par pairs" },
    ],
  },
  {
    slug: "automatisation-veille-concurrentielle",
    title: "Automatisation de la veille concurrentielle",
    client: "Distributeur Multi-enseignes",
    category: "Automatisation & Web Scraping",
    description:
      "Mise en place d'un pipeline de web scraping automatisé pour le suivi quotidien des prix concurrents sur 200 références.",
    technologies: ["Python", "Web Scraping", "Automatisation"],
    image: "/images/portfolio/project-scraping.svg",
    results: [
      { label: "Références suivies", before: "20 (manuel)", after: "200 (automatisé)" },
      { label: "Fréquence de mise à jour", before: "Hebdomadaire", after: "Quotidienne" },
    ],
  },
  {
    slug: "assistant-conversationnel-service-client",
    title: "Assistant conversationnel pour le service client",
    client: "Opérateur de Services",
    category: "IA Générative",
    description:
      "Déploiement d'un chatbot basé sur un LLM pour automatiser le traitement des demandes clients de premier niveau.",
    technologies: ["LLM", "Python", "Chatbots IA"],
    image: "/images/portfolio/project-chatbot.svg",
    results: [
      { label: "Demandes traitées automatiquement", before: "0 %", after: "62 %" },
      { label: "Temps de réponse moyen", before: "24 h", after: "< 1 min" },
    ],
  },
];
