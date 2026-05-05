export const skills = {
  Backend: ["Java Spring Boot", "PHP Laravel", "Django", "REST API", "Python"],
  Frontend: ["React.js", "Vue.js", "JavaScript", "HTML5/CSS3", "Tailwind CSS"],
  "Bases de données": ["MySQL", "PostgreSQL", "Firebase"],
  "Outils & IA": ["Git", "GitHub", "Docker", "Postman", "OpenCV", "TensorFlow"],
}

export const projects = [
  {
    id: "01",
    title: "AGORA-Campus",
    subtitle: "Gestion des Absences — IA Biométrique",
    description:
      "Pointage automatique par reconnaissance faciale (OpenCV) et QR code. Tableau de bord administrateur et statistiques en temps réel.",
    tags: ["Laravel", "Vue.js", "OpenCV", "QR Code", "MySQL", "IA"],
    color: "#00f5c4",
    emoji: "🧠",
  },
  {
    id: "02",
    title: "Ecoride",
    subtitle: "Application de covoiturage",
    description:
      "Plateforme connectant conducteurs et passagers pour faciliter les déplacements tout en réduisant les coûts et les émissions de CO₂.",
    tags: ["Spring Boot", "React.js", "MySQL", "Messagerie"],
    color: "#7b61ff",
    emoji: "🚗",
  },
  {
    id: "03",
    title: "Cabinet Ophtalmologique",
    subtitle: "Solution médicale complète",
    description:
      "Gestion des patients, rendez-vous, dossiers, ordonnances et facturation via API REST sécurisée avec authentification JWT.",
    tags: ["Spring Boot", "React.js", "PostgreSQL", "REST API", "JWT"],
    color: "#ff6b6b",
    emoji: "👁️",
  },
  {
    id: "04",
    title: "Incidents IT",
    subtitle: "Plateforme de ticketing",
    description:
      "Workflow de résolution, assignation automatique et tableau de bord analytique pour la gestion des incidents informatiques.",
    tags: ["Django", "React.js", "SQLite", "REST API"],
    color: "#f59e0b",
    emoji: "🎫",
  },
  {
    id: "05",
    title: "Code Arena",
    subtitle: "Apprentissage & Réseau Social",
    description:
      "Plateforme de formation au code avec réseau social type LinkedIn : profils, publication de projets et mise en relation via WebSocket.",
    tags: ["Vue.js", "Laravel", "MySQL", "WebSocket"],
    color: "#06b6d4",
    emoji: "⚔️",
  },
]

export const certifications = [
  { name: "Développement Web, IA & Robotique/IoT", org: "YaneCode Academy" },
  { name: "Oracle SQL Explorer", org: "Oracle" },
  { name: "Oracle Java Foundations", org: "Oracle" },
]