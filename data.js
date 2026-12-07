// Modifiez ce fichier pour actualiser les informations sans toucher à la mise en page.
window.PORTFOLIO_DATA = {
  skills: [
    {
      title: "Développement & bases de données",
      level: "solid",
      items: ["Python · Django", "SQL · PostgreSQL · MySQL", "PHP · Laravel · Symfony 6", "Doctrine ORM", "API REST", "Git · GitHub"]
    },
    {
      title: "Web & visualisation",
      level: "solid",
      items: ["React.js · JavaScript", "HTML · CSS · Bootstrap", "WordPress", "Google Maps API · Leaflet", "Jupyter · Google Colab"]
    },
    {
      title: "Data engineering & IA",
      level: "learning",
      items: ["pandas · PySpark", "Apache Airflow · dbt", "Docker · GitHub Actions (CI/CD)", "AWS ou GCP · à préciser", "BigQuery · Snowflake", "Great Expectations", "scikit-learn · pgvector · RAG/LLM"]
    }
  ],
  projects: [
    {
      title: "Recommandation de centres de santé",
      category: "Data",
      featured: true,
      problem: "Aider chaque personne à trouver un centre de santé adapté à sa localisation et à ses besoins médicaux.",
      role: "Modélisation de la base PostgreSQL, conception de l’API REST et développement de l’algorithme de recommandation.",
      stack: ["Python", "Django", "PostgreSQL", "React.js", "Leaflet"],
      result: "Projet de recommandation géolocalisée. Résultats d’usage et mesures d’impact à documenter.",
      github: "",
      demo: "",
      visual: "map"
    },
    {
      title: "ANADEB — application métier",
      category: "Back-end",
      problem: "Application web métier nécessitant une attention particulière aux performances et à l’accès aux données.",
      role: "Contribution à l’optimisation de l’application : analyse des requêtes SQL et pistes autour du cache.",
      stack: ["Symfony 6", "Doctrine ORM", "SQL", "Cache"],
      result: "Gains de performance à quantifier avec une mesure avant/après.",
      website: "https://anadeb.tg/",
      visual: "performance"
    },
    {
      title: "Zonta Lomé Millennium",
      category: "Web",
      secondary: true,
      problem: "Donner une présence en ligne claire à une organisation et à ses actions.",
      role: "Réalisation d’un site institutionnel complet.",
      stack: ["WordPress"],
      result: "Site institutionnel livré.",
      website: "https://zontalomemillenium.tg/",
      visual: "editorial"
    },
    {
      title: "SolagnonMag",
      category: "Web",
      secondary: true,
      problem: "Créer un espace éditorial pour publier et consulter des contenus magazine.",
      role: "Réalisation d’un web magazine.",
      stack: ["WordPress"],
      result: "Web magazine livré.",
      website: "https://solagnonmag.tg/",
      visual: "magazine"
    },
    {
      title: "Emploi du temps scolaire",
      category: "Web",
      secondary: true,
      problem: "Faciliter la consultation d’un emploi du temps scolaire.",
      role: "Projet à documenter : préciser les fonctionnalités réalisées et sa contribution.",
      stack: ["Technologies à préciser"],
      result: "Résultat à préciser.",
      github: "",
      visual: "schedule"
    },
    {
      title: "Site web de restaurant",
      category: "Web",
      secondary: true,
      problem: "Présenter un restaurant et ses informations en ligne.",
      role: "Projet à documenter : préciser les fonctionnalités réalisées et sa contribution.",
      stack: ["Technologies à préciser"],
      result: "Résultat à préciser.",
      github: "",
      visual: "restaurant"
    }
  ],
  roadmap: [
    {
      title: "Pipeline ELT de bout en bout",
      description: "API ouverte → orchestration Airflow → PostgreSQL / BigQuery → transformations et tests qualité avec dbt → dashboard.",
      stack: ["Airflow", "PostgreSQL / BigQuery", "dbt", "Docker", "GitHub Actions"]
    },
    {
      title: "Batch à grande échelle",
      description: "Traiter un jeu de données avec PySpark et comparer les performances à une approche pandas.",
      stack: ["PySpark", "pandas", "Python"]
    },
    {
      title: "Données pour l’IA & recherche sémantique",
      description: "Ingestion de documents, création d’embeddings et recherche sémantique pour un parcours RAG.",
      stack: ["Python", "PostgreSQL", "pgvector", "RAG"]
    }
  ],
  experience: [
    {
      role: "Stagiaire en développement web back-end",
      company: "Café Informatique (Netmaster)",
      location: "Lomé, Togo",
      period: "Janvier – Juin 2026",
      highlights: [
        "Diagnostic et optimisation d’une application Symfony 6 en production : analyse des requêtes SQL, du cache et de l’architecture.",
        "Refonte de modules front/back sur une application métier complexe avec Doctrine ORM.",
        "Livraison de deux sites WordPress complets pour des clients réels."
      ],
      metric: "Temps de réponse avant/après à mesurer et à ajouter."
    }
  ],
  education: [
    { type: "Formation", title: "Mastère 1 Expert en Ingénierie Informatique", organization: "En cours", period: "En cours" },
    { type: "Diplôme", title: "Licence en Architecture des Logiciels", organization: "ESGIS", period: "2022–2025" },
    { type: "Attestation", title: "IBM Data Science", organization: "IBM", period: "Lien de vérification à ajouter", verification: "" },
    { type: "Objectif", title: "Certification cloud / data", organization: "AWS Cloud Practitioner, GCP, Databricks ou dbt Fundamentals — choix à préciser", period: "À venir" }
  ],
  socials: [
    { label: "GitHub", url: "" },
    { label: "LinkedIn", url: "" }
  ]
};
