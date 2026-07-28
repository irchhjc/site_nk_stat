export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo?: string;
  linkedin?: string;
};

// Ajoutez un membre en ajoutant simplement un nouvel objet à ce tableau.
export const team: TeamMember[] = [
  {
    name: "Dr. N. Konan",
    role: "Fondateur & Directeur Data Science",
    bio: "Statisticien-économiste, plus de 10 ans d'expérience en modélisation, enquêtes nationales et intelligence artificielle appliquée.",
  },
  {
    name: "K. Ouattara",
    role: "Lead Business Intelligence",
    bio: "Spécialiste Power BI & Tableau, expert en conception de systèmes décisionnels pour des organisations multi-sites.",
  },
  {
    name: "S. Traoré",
    role: "Data Engineer & IA",
    bio: "Ingénieur data, spécialisé en automatisation, web scraping et intégration de solutions d'IA générative.",
  },
  {
    name: "M. Bamba",
    role: "Responsable Enquêtes & Statistiques",
    bio: "Expert en méthodologie d'enquête, conception de questionnaires KoboToolbox et analyse économétrique de terrain.",
  },
];
