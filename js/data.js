/* ============================================================
   Données du portfolio (bilingues FR/EN).
   Tout le contenu modifiable est ici : ajoute / édite librement.
   Noms de fichiers : voir assets/CONVENTION-NOMMAGE.md
   ============================================================ */

const DATA = {

  /* --- Valeurs (chips "À propos") --- */
  values: {
    fr: ["Rigueur", "Persévérance", "Excellence", "Respect", "Esprit analytique", "Communication", "Prévenir plutôt que guérir", "Regard critique", "Décomposer les problèmes", "Essayer avant de demander", "Qualité avant quantité", "Simplicité avant complexité", "Éviter la répétition inutile"],
    en: ["Rigor", "Perseverance", "Excellence", "Respect", "Analytical mindset", "Communication", "Prevention over cure", "Critical thinking", "Decomposing problems", "Trying before asking", "Quality over quantity", "Simplicity over complexity", "No useless repetition"]
  },

  /* --- Statistiques (À propos) --- */
  stats: [
    { value: 16, plus: true,  label: { fr: "Projets réalisés", en: "Projects built" } },
    { value: 5,  plus: false, label: { fr: "Stages en entreprise", en: "Company internships" } },
    { value: 3,  plus: true,  label: { fr: "Certifications", en: "Certifications" } },
    { value: 2021, raw: true, label: { fr: "Premier stage", en: "First internship" } }
  ],

  /* --- Formation (compétences théoriques) --- */
  formation: [
    {
      short: "BUT", year: "2024",
      title: { fr: "BUT Informatique - Université de Reims", en: "BUT Computer Science - University of Reims" },
      meta:  { fr: "2024 – 2027 · 3e année dès septembre 2026", en: "2024 – 2027 · Final year from September 2026" },
      desc:  { fr: "Conception, développement, données, réseaux et gestion de projet.", en: "Design, development, data, networks and project management." },
      file:  "assets/documents/certificate-but-notes.pdf",
      fileLabel: { fr: "Relevé de notes (1re année) ↓", en: "Academic transcript (year 1) ↓" }
    },
    {
      short: "Le Wagon", year: "2023",
      title: { fr: "Le Wagon - Concepteur Développeur Web", en: "Le Wagon - Web Development Bootcamp" },
      meta:  { fr: "2023 – 2024 · Paris", en: "2023 – 2024 · Paris" },
      desc:  { fr: "Formation intensive full-stack (Ruby on Rails, JavaScript).", en: "Intensive full-stack bootcamp (Ruby on Rails, JavaScript)." },
      file:  "assets/documents/certificate-le-wagon.pdf",
      fileLabel: { fr: "Voir l'attestation ↓", en: "View certificate ↓" }
    }
  ],

  /* --- Compétences pratiques (grille interactive) --- */
  competences: [
    { key: "dev",    title: { fr: "Développement d'applications", en: "Application development" }, desc: { fr: "Concevoir et réaliser des applications web complètes, du front au back.", en: "Design and build complete web apps, front to back." } },
    { key: "optim",  title: { fr: "Algorithmique & optimisation", en: "Algorithms & optimization" }, desc: { fr: "Structurer des algorithmes efficaces, fiables et lisibles.", en: "Build efficient, reliable, readable algorithms." } },
    { key: "sys",    title: { fr: "Systèmes & réseaux", en: "Systems & networks" }, desc: { fr: "Déployer et administrer environnements et infrastructures.", en: "Deploy and administer environments and infrastructure." } },
    { key: "data",   title: { fr: "Données & bases de données", en: "Data & databases" }, desc: { fr: "Modéliser, sécuriser et exploiter les données.", en: "Model, secure and leverage data." } },
    { key: "projet", title: { fr: "Gestion de projet & produit", en: "Project & product management" }, desc: { fr: "Cadrer le besoin, prioriser, piloter la valeur.", en: "Frame needs, prioritize, drive value." } },
    { key: "equipe", title: { fr: "Travail en équipe", en: "Teamwork" }, desc: { fr: "Collaborer efficacement en méthodologie agile.", en: "Collaborate effectively with agile methodology." } }
  ],

  /* --- Projets (le visuel attendu = assets/images/project-<id>.jpg) --- */
  projects: [
    {
      id: "sam", year: "2026", featured: true,
      role: { fr: "Conception produit & développement - Codilee", en: "Product design & development - Codilee" },
      title: "Sam",
      tagline: { fr: "Faire un don à une personne sans-abri en 1 scan.", en: "Donate to a homeless person in one scan." },
      desc: { fr: "Application web progressive (PWA) permettant de faire un don immédiat à une personne sans-abri via un QR code remis par une association. 100 % du don revient au bénéficiaire. Espaces dédiés par association, paiements Stripe Connect, sécurité multi-tenant.", en: "A progressive web app (PWA) enabling instant donations to a homeless person via a QR code provided by a partner charity. 100% goes to the beneficiary. Per-charity dashboards, Stripe Connect payments, multi-tenant security." },
      tech: ["Next.js", "TypeScript", "Supabase", "Stripe Connect", "Tailwind"],
      competences: ["dev", "data", "projet", "sys"],
      demo: "https://samapp.net/", image: "assets/images/project-sam.jpg"
    },
    {
      id: "spoffee", year: "2026", featured: true,
      role: { fr: "Conception produit & développement - Codilee", en: "Product design & development - Codilee" },
      title: "Spoffee",
      tagline: { fr: "Réservez votre coin de travail dans un café.", en: "Book your workspace in a café." },
      desc: { fr: "Marketplace mettant en relation des travailleurs nomades et des cafés proposant des espaces réservables en ligne. Carte interactive, réservation et paiement Stripe, tableau de bord pour les établissements.", en: "A marketplace connecting remote workers with cafés offering bookable workspaces. Interactive map, Stripe payments, owner dashboard." },
      tech: ["Next.js", "React", "TypeScript", "Supabase", "Stripe"],
      competences: ["dev", "data", "projet", "equipe"],
      demo: "https://www.spoffee.com/", image: "assets/images/project-spoffee.jpg"
    },
    /* VITRINES-PROJETS (tour complet du 10/12/2026) : Remplico, La Planque, Success Story.
       Visuels attendus : assets/images/project-remplico.jpg, project-la-planque.jpg, project-success-story.jpg
       (sans visuel, la carte affiche son titre). */
    {
      id: "remplico", year: "2026", featured: true,
      role: { fr: "Produit personnel - Antoine Barthélémy EI", en: "Own product - Antoine Barthélémy EI" },
      title: "Remplico",
      tagline: { fr: "Un raccourci, et le formulaire se remplit à partir de ce qui est à l'écran.", en: "One shortcut, and the form fills itself from what's on screen." },
      desc: { fr: "Application Windows qui lit un document ou une page et remplit les champs d'un formulaire, dans le navigateur comme dans un logiciel. En phase de tests : version 0.2.34 publiée en décembre 2026, aucune valeur fausse sur 57 scénarios réels dans 8 métiers.", en: "A Windows app that reads a document or a page and fills in the fields of a form, in the browser or in desktop software. Currently in testing: version 0.2.34 released in December 2026, zero wrong values across 57 real-world scenarios in 8 business domains (HR, accounting, legal, healthcare and more)." },
      tech: ["C#", ".NET", "Windows", "Automated testing"],
      competences: ["dev", "optim", "projet"],
      demo: "https://antoinebarthelemy.dev/remplico/", image: "assets/images/project-remplico.jpg"
    },
    {
      id: "la-planque", year: "2026", featured: false,
      role: { fr: "Média personnel - Antoine Barthélémy EI", en: "Own media - Antoine Barthélémy EI" },
      title: "La Planque",
      tagline: { fr: "L'actualité et les secrets de GTA 6, chaque jour, sur 3 plateformes.", en: "Daily GTA 6 news and secrets, on 3 platforms." },
      desc: { fr: "Chaîne francophone sur GTA 6 : un short par jour sur YouTube, TikTok et Instagram, et une vidéo longue chaque semaine. Toute la chaîne de production est construite et en grande partie automatisée : sujet, script, voix, montage, sous-titres, programmation. Au 10/12/2026 : 101 abonnés YouTube et 92 100 vues YouTube sur 28 jours. Page de création de plaques en 3D pour la communauté.", en: "A French-language channel about GTA 6: one short a day on YouTube, TikTok and Instagram, plus a weekly long-form video. I built the whole production pipeline, largely automated: topic research, script, voice, editing, captions and scheduling. As of Dec 10, 2026: 101 YouTube subscribers and 92,100 YouTube views over 28 days. Also a 3D licence-plate designer page for the community." },
      tech: ["Video production", "Automation", "Analytics", "three.js"],
      competences: ["dev", "projet", "data"],
      demo: "https://www.youtube.com/@laplanquegta", image: "assets/images/project-la-planque.jpg"
    },
    /* Projets de l'entreprise ajoutés le 11/12/2026 (liste unique des vitrines).
       Visuels : vraies captures seulement (project-metrezo.png, project-bon-geste-muscu.png). */
    {
      id: "plaques-la-planque", year: "2026", featured: false,
      role: { fr: "Vente de marchandises - Antoine Barthélémy EI", en: "Sale of goods - Antoine Barthélémy EI" },
      title: { fr: "Plaques La Planque", en: "La Planque licence plates" },
      tagline: { fr: "Des plaques décoratives personnalisées, créées en 3D en ligne.", en: "Custom decorative licence plates, designed in 3D online." },
      desc: { fr: "Plaques décoratives personnalisées de style Miami, sous la marque La Planque. Page de création en 3D en ligne, avec vue « au mur » à 360°. Fournisseurs mis en concurrence et devis obtenus sous le coût cible (déc. 2026). Précommandes à partir de janvier 2027.", en: "Custom Miami-style decorative licence plates under the La Planque brand. A live 3D designer page with a 360° \"on the wall\" view. I put suppliers in competition and obtained quotes under the target cost (Dec 2026). Pre-orders open from January 2027." },
      tech: ["three.js", "E-commerce", "Sourcing", "Supplier quotes"],
      competences: ["dev", "projet"],
      demo: "https://antoinebarthelemy.dev/la-planque/", image: "assets/images/project-plaques-la-planque.jpg"
    },
    {
      id: "geo-audits", year: "2026", featured: false,
      role: { fr: "Conseil et audit - Antoine Barthélémy EI", en: "Consulting & audit - Antoine Barthélémy EI" },
      title: { fr: "Audits de visibilité IA", en: "AI Search Visibility Audits" },
      tagline: { fr: "Mesurer comment les assistants d'IA recommandent les restaurants.", en: "Measuring how AI assistants recommend restaurants." },
      desc: { fr: "Méthode reproductible de mesure de la visibilité des restaurants dans ChatGPT et Claude, avec une base figée pour comparer chaque « après » au « avant ». 124 restaurants de Reims suivis sur 6 mesures (nov.-déc. 2026), méthode étendue à Lille, 5 rapports d'audit remis.", en: "A repeatable method to measure how ChatGPT and Claude recommend restaurants, with a frozen baseline so every \"after\" can be compared to the \"before\". 124 restaurants in Reims tracked across 6 measurement runs (Nov to Dec 2026), method extended to Lille, 5 audit reports delivered." },
      tech: ["Generative Engine Optimization", "Data analysis", "PowerShell", "Prompt engineering"],
      competences: ["data", "optim", "projet"],
      image: "assets/images/project-geo-audits.jpg"
    },
    {
      id: "metrezo", year: "2026", featured: false,
      role: { fr: "Développement - Antoine Barthélémy EI", en: "Software development - Antoine Barthélémy EI" },
      title: "Metrezo",
      tagline: { fr: "« Voir chez moi » : la 3D et la réalité augmentée pour les boutiques de meubles en ligne.", en: "\"View in my room\": 3D and augmented reality for online furniture stores." },
      desc: { fr: "Un bouton « Voir chez moi » sur la fiche produit : le meuble s'affiche en 3D puis se pose à taille réelle dans la pièce, en réalité augmentée. Démo en ligne depuis novembre 2026, avec deux guides pour les boutiques. Prospection menée moi-même : 58 boutiques contactées (déc. 2026).", en: "A \"View in my room\" button on the product page: the item shows in 3D, then is placed at real scale in your room with augmented reality. Live demo since Nov 2026, along with two guides for store owners. I ran the outreach myself: 58 online stores contacted (Dec 2026)." },
      tech: ["model-viewer", "WebXR", "three.js", "JavaScript", "B2B sales"],
      competences: ["dev", "projet"],
      demo: "https://antoinebarthelemy.dev/catalogue-ra/boutique/", image: "assets/images/project-metrezo.png"
    },
    {
      id: "bon-geste-muscu", year: "2026", featured: false,
      role: { fr: "Développement - Antoine Barthélémy EI", en: "Software development - Antoine Barthélémy EI" },
      title: "Bon Geste Muscu",
      tagline: { fr: "Un écran d'aide au geste sur chaque machine de musculation.", en: "An exercise-guidance screen on every gym machine." },
      desc: { fr: "Une tablette sur la machine montre le bon mouvement sur un corps 3D animé, muscles sollicités en surbrillance (modèle anatomique de 159 muscles et 234 os, Z-Anatomy, CC BY-SA). Démo pour 3 exercices. 49 salles et coachs contactés, 1 gérant rencontré, 5 vidéos publiées (déc. 2026).", en: "A tablet on the machine shows the right movement on an animated 3D body, with the working muscles highlighted (open anatomy model with 159 muscles and 234 bones, Z-Anatomy, CC BY-SA). Tablet demo for 3 exercises. 49 gyms and coaches contacted, one gym manager met in person, 5 videos published (Dec 2026)." },
      tech: ["three.js", "3D animation", "Product discovery", "User interviews"],
      competences: ["dev", "projet"],
      demo: "https://www.youtube.com/@bongeste.muscu51", image: "assets/images/project-bon-geste-muscu.png"
    },
    {
      id: "chantier-paye", year: "2026", featured: false,
      role: { fr: "Conseil et audit - Antoine Barthélémy EI", en: "Consulting & audit - Antoine Barthélémy EI" },
      title: "Chantier Payé",
      tagline: { fr: "Une offre d'audit de process pour les petites entreprises du bâtiment.", en: "A process-audit offer for small construction firms." },
      desc: { fr: "Audit de bout en bout d'une petite entreprise du bâtiment, selon la méthode DMAIC (Lean Six Sigma) : classer les améliorations par gain, coût et effort, mettre en place celles choisies, prouver le gain. Maquette, guide gratuit, prospectus et script d'appel ; 148 entreprises contactées sur 4 canaux, délivrabilité des mails 9,9/10.", en: "An end-to-end audit of a small construction business following the DMAIC (Lean Six Sigma) method: rank improvements by gain, cost and effort, implement the ones the owner picks, and prove the gain. I designed the mock-up, a free guide, a flyer and a call script, then tested 4 outreach channels on 148 firms, reaching a 9.9/10 email deliverability score." },
      tech: ["DMAIC", "Lean Six Sigma", "Process improvement", "Outbound prospecting"],
      competences: ["projet", "data"],
      demo: "https://www.facebook.com/chantierpaye", image: "assets/images/project-chantier-paye.jpg"
    },
    {
      id: "success-story", year: "2026", featured: false,
      role: { fr: "Média personnel - Antoine Barthélémy EI", en: "Own media - Antoine Barthélémy EI" },
      title: "Success Story",
      tagline: { fr: "Des professionnels racontent comment ils ont construit leur parcours.", en: "Professionals tell how they built their careers." },
      desc: { fr: "Série d'interviews sur YouTube (en français) : entrepreneurs, artisans et professionnels racontent leur parcours, pour les jeunes qui cherchent leur voie. Je trouve les invités, mène les interviews, monte et publie (vidéos longues et shorts). En pause pendant mon stage, reprise au printemps 2027.", en: "A YouTube interview series (in French) where entrepreneurs, craftspeople and professionals tell how they built their careers, for young people looking for their path. I find the guests, run the interviews, and handle editing and publishing (long-form videos and shorts). On pause during my internship, back in spring 2027." },
      tech: ["Interviewing", "Video editing", "Content strategy"],
      competences: ["projet", "equipe"],
      demo: "https://www.youtube.com/@antoinebarthelemy9624", image: "assets/images/project-success-story.jpg"
    },
    {
      id: "creation-entreprise", year: "2026", featured: false,
      role: { fr: "Projet personnel · Étude entrepreneuriale", en: "Personal project · Entrepreneurial study" },
      title: { fr: "Création d'entreprise", en: "Company-creation study" },
      tagline: { fr: "Concevoir une plateforme de mise en relation investisseurs / porteurs de projet.", en: "Designing a platform connecting investors with project creators." },
      desc: { fr: "Étude complète de création d'entreprise : recherche de l'idée, sélection du projet, analyse des avantages et des risques, et modèle économique d'une plateforme d'investissement reliant investisseurs et porteurs de projet. Une démarche d'analyse produit et de cadrage du besoin.", en: "A full company-creation study: idea generation, project selection, risk/benefit analysis and the business model of an investment platform connecting investors with project owners. A product-analysis and needs-framing approach." },
      tech: ["Market research", "Business model", "Product analysis"],
      competences: ["projet"],
      image: "assets/images/project-creation-entreprise.jpg",
      docs: [{ label: { fr: "Étude complète", en: "Full study" }, file: "assets/documents/doc-creation-entreprise.pdf" }]
    },
    {
      id: "geevent", year: "2025", featured: false,
      role: { fr: "Projet d'équipe (5) · BUT Informatique", en: "Team project (5) · CS degree" },
      title: "Ge'Event",
      tagline: { fr: "Concevoir une application de gestion d'événements en méthodologie SCRUM.", en: "Designing an event-management app with the SCRUM methodology." },
      desc: { fr: "Projet de Management des SI mené à cinq en SCRUM : rédaction du cahier des charges, diagramme de cas d'utilisation, charte graphique et maquette Figma, puis développement par sprints. Contribution au cadrage fonctionnel et au suivi agile.", en: "An IS-management project carried out by a team of five using SCRUM: specifications, use-case diagram, graphic charter and Figma mockup, then sprint-based development. Contributed to functional framing and agile follow-up." },
      tech: ["SCRUM", "UML", "Figma", "Specifications"],
      competences: ["projet", "equipe", "dev"],
      image: "assets/images/project-geevent.jpg",
      docs: [
        { label: { fr: "Cahier des charges", en: "Specifications" }, file: "assets/documents/doc-geevent-cahier-des-charges.pdf" },
        { label: { fr: "Rapport SCRUM", en: "SCRUM report" }, file: "assets/documents/doc-geevent-scrum.pdf" }
      ]
    },
    {
      id: "bases-de-donnees", year: "2025", featured: false,
      role: { fr: "Projets · BUT Informatique", en: "Projects · CS degree" },
      title: { fr: "Conception de bases de données", en: "Database design" },
      tagline: { fr: "Modéliser et exploiter des bases de données, du MCD aux requêtes SQL.", en: "Modeling and querying databases, from the conceptual model to SQL." },
      desc: { fr: "Deux projets de bases de données : conception complète (analyse, modèle entité-association, modèle relationnel, création et alimentation des tables) pour la gestion d'un club de voile, puis exploitation et analyse statistique d'une base de données de supermarché.", en: "Two database projects: full design (analysis, entity-relationship model, relational model, table creation and population) for a sailing-club management system, then querying and statistical analysis of a supermarket database." },
      tech: ["MySQL", "SQL", "Conceptual / logical models", "Statistics"],
      competences: ["data", "optim"],
      image: "assets/images/project-bases-de-donnees.jpg",
      docs: [
        { label: { fr: "BD · Club de voile", en: "DB · Sailing club" }, file: "assets/documents/doc-bd-club-voile.pdf" },
        { label: { fr: "BD · Supermarché", en: "DB · Supermarket" }, file: "assets/documents/doc-bd-supermarche.pdf" }
      ]
    },
    {
      id: "graphes", year: "2025", featured: false,
      role: { fr: "Projet (binôme) · BUT Informatique", en: "Pair project · CS degree" },
      title: { fr: "Théorie des graphes", en: "Graph theory" },
      tagline: { fr: "Résoudre un problème de planning par la coloration de graphes.", en: "Solving a scheduling problem with graph coloring." },
      desc: { fr: "Application de la théorie des graphes à un problème concret de planification : construction du graphe adjoint, algorithme de Welsh-Powell, coloration et déduction d'un planning optimal de passage devant les jurys.", en: "Applying graph theory to a real scheduling problem: building the line graph, the Welsh-Powell algorithm, coloring and deriving an optimal jury-scheduling plan." },
      tech: ["Graph theory", "Welsh-Powell", "Algorithms"],
      competences: ["optim"],
      image: "assets/images/project-graphes.jpg",
      docs: [{ label: { fr: "Rapport", en: "Report" }, file: "assets/documents/doc-graphes.pdf" }]
    },
    {
      id: "travail-equipe", year: "2025", featured: false,
      role: { fr: "Projet d'équipe (3) · BUT Informatique", en: "Team project (3) · CS degree" },
      title: { fr: "Travail en équipe", en: "Teamwork" },
      tagline: { fr: "Organiser, planifier et capitaliser le travail d'une équipe projet.", en: "Organizing, planning and capitalizing a project team's work." },
      desc: { fr: "Analyse réflexive de l'organisation d'une équipe sur le projet CultureJam (réseau social culturel inspiré de BeReal) : répartition des tâches, planning prévisionnel vs réalisé, points forts et points faibles, et capitalisation d'expérience.", en: "A reflective analysis of a team's organization on the CultureJam project (a culture-focused social network inspired by BeReal): task allocation, planned vs actual schedule, strengths and weaknesses, and lessons learned." },
      tech: ["Agile methodology", "Planning", "Retrospective"],
      competences: ["equipe", "projet"],
      image: "assets/images/project-travail-equipe.jpg",
      docs: [{ label: { fr: "Rapport", en: "Report" }, file: "assets/documents/doc-travail-equipe.pdf" }]
    },
    {
      id: "culture-jam", year: "2024", featured: false,
      role: { fr: "Projet d'équipe - Le Wagon", en: "Team project - Le Wagon" },
      title: "Culture Jam",
      tagline: { fr: "Un réseau social pour nourrir sa curiosité culturelle.", en: "A social network to feed cultural curiosity." },
      desc: { fr: "Réseau social encourageant le partage d'activités culturelles, en réaction au contenu superficiel des réseaux traditionnels. Contenu instructif et personnalisé.", en: "A social network encouraging the sharing of cultural activities, reacting to the superficial content of mainstream networks. Educational, personalized content." },
      tech: ["Ruby on Rails", "JavaScript", "PostgreSQL"],
      competences: ["dev", "equipe", "projet"],
      github: "https://github.com/AntoineBarthelemy/Culture-Jam-School", image: "assets/images/project-culture-jam.jpg"
    },
    {
      id: "unbelievably", year: "2024", featured: false,
      role: { fr: "Projet d'équipe (4) - Le Wagon", en: "Team project (4) - Le Wagon" },
      title: "Unbelievably",
      tagline: { fr: "Un Airbnb d'activités imaginaires et fantastiques.", en: "An Airbnb of imaginary, fantastical activities." },
      desc: { fr: "Application inspirée d'Airbnb proposant des activités fantastiques. Réalisée à quatre en méthodologie agile.", en: "An Airbnb-inspired web app offering fantastical activities. Built by a team of four using agile methodology." },
      tech: ["Ruby on Rails", "Stimulus", "Bootstrap", "Git"],
      competences: ["dev", "equipe", "projet"],
      github: "https://github.com/AntoineBarthelemy/Unbelievably-School", image: "assets/images/project-unbelievably.jpg"
    },
    {
      id: "poste-dev", year: "2024", featured: false,
      role: { fr: "Projet d'équipe (3) · BUT Informatique", en: "Team project (3) · CS degree" },
      title: { fr: "Poste de développement", en: "Developer workstation" },
      tagline: { fr: "Comparer, choisir et installer un système d'exploitation pour le développement.", en: "Comparing, choosing and installing an OS for development." },
      desc: { fr: "Analyse comparative des systèmes d'exploitation du marché, choix argumenté, puis installation et configuration complète d'un poste de développement, avec schéma de l'architecture logicielle.", en: "Comparative analysis of available operating systems, a reasoned choice, then full installation and configuration of a developer workstation, with a software-architecture diagram." },
      tech: ["Linux", "Windows", "Virtualization"],
      competences: ["sys"],
      image: "assets/images/project-poste-dev.jpg",
      docs: [{ label: { fr: "Rapport", en: "Report" }, file: "assets/documents/doc-poste-dev.pdf" }]
    },
    {
      id: "gpt-youtube", year: "2023", featured: false,
      role: { fr: "Projet personnel - HK-Tech", en: "Personal project - HK-Tech" },
      title: { fr: "GPT × YouTube", en: "GPT × YouTube" },
      tagline: { fr: "Résumer une vidéo YouTube via une simple URL.", en: "Summarize a YouTube video from a single URL." },
      desc: { fr: "Application connectée à l'API OpenAI : transcription audio (Whisper) puis traitement par GPT-3.5 Turbo à partir d'une URL et de prompts utilisateur. Idée anticipée avant la sortie officielle de la fonctionnalité.", en: "An app connected to the OpenAI API: audio transcription (Whisper) then GPT-3.5 Turbo processing from a URL and user prompts. Anticipated before the feature's official release." },
      tech: ["Python", "OpenAI API", "Whisper", "HTML", "JavaScript"],
      competences: ["dev", "optim"],
      github: "https://github.com/AntoineBarthelemy/Html-Css-Js-Python-ChatGPT-Youtube", image: "assets/images/project-gpt-youtube.jpg"
    },
    {
      id: "zcasino", year: "2023", featured: false,
      role: { fr: "Projet personnel", en: "Personal project" },
      title: "ZCasino",
      tagline: { fr: "Le jeu de la roulette en Python.", en: "The roulette game in Python." },
      desc: { fr: "Reproduction du jeu de la roulette en console (POO, exceptions, boucles, modularité), inspirée du livre de Vincent Le Goff.", en: "A console reproduction of roulette (OOP, exceptions, loops, modularity), inspired by Vincent Le Goff's book." },
      tech: ["Python", "OOP"],
      competences: ["optim", "dev"],
      github: "https://github.com/AntoineBarthelemy/Python-ZCasino", image: "assets/images/project-zcasino.jpg"
    },
    {
      id: "meteo", year: "2022", featured: false,
      role: { fr: "Projet personnel - HK-Tech", en: "Personal project - HK-Tech" },
      title: { fr: "Application météo", en: "Weather app" },
      tagline: { fr: "Consulter la météo de n'importe quelle ville du monde.", en: "Check the weather of any city in the world." },
      desc: { fr: "Petite application web réalisée lors de la dernière semaine de mon stage chez HK-Tech, reliée à l'API OpenWeatherMap. L'utilisateur saisit le nom d'une ville et obtient en retour sa météo : température, humidité et ensoleillement. Une mise en pratique concrète des bases acquises pendant le stage.", en: "A small web app built during the final week of my HK-Tech internship, connected to the OpenWeatherMap API. The user enters a city name and gets its weather in return: temperature, humidity and sunshine. A hands-on application of the fundamentals learned during the internship." },
      tech: ["HTML5", "CSS3", "JavaScript", "OpenWeatherMap API"],
      competences: ["dev"],
      image: "assets/images/project-meteo.jpg"
    }
  ],

  /* --- Stages (parcours, affichés sur le globe par ville) ---
     rapport attendu = assets/documents/report-<entreprise>.pdf
     lat/lng = coordonnées de la ville (pour le globe) --- */
  stages: [
    /* VITRINES-STAGE : bloc ArianeGroup. Pour tout retirer, supprimer ce bloc
       et remettre stats « Company internships » à 4. */
    {
      period: { fr: "Janv. – Avr. 2027", en: "Jan – Apr 2027" },
      title: { fr: "Analyste Développeur d'Outils Bureautiques RH", en: "HR Office Tools Analyst Developer (Analyste Développeur d'Outils Bureautiques RH)" },
      org: { fr: "ArianeGroup, Vert-le-Petit", en: "ArianeGroup, Vert-le-Petit, France" },
      desc: { fr: "Stage de fin de BUT Informatique (14 semaines).", en: "Final internship of my Bachelor's degree in Computer Science (BUT), 14 weeks." },
      city: "Vert-le-Petit", lat: 48.5517, lng: 2.3653
    },
    {
      period: { fr: "Avr. – Juin 2026", en: "Apr – Jun 2026" },
      title: { fr: "Software Programmer", en: "Software Programmer" },
      org: { fr: "Codilee · Paris", en: "Codilee · Paris" },
      desc: { fr: "Conception et développement d'applications web (Sam & Spoffee) : Next.js, TypeScript, Supabase, Stripe. Approche produit de bout en bout.", en: "Design and development of web apps (Sam & Spoffee): Next.js, TypeScript, Supabase, Stripe. End-to-end product approach." },
      report: "assets/documents/report-codilee.pdf",
      city: "Paris", lat: 48.8566, lng: 2.3522
    },
    {
      period: { fr: "Fév. – Avr. 2023", en: "Feb – Apr 2023" },
      title: { fr: "Web Designer", en: "Web Designer" },
      org: { fr: "Mainnevret Malblanc Avocats · Reims", en: "Mainnevret Malblanc Law Firm · Reims" },
      desc: { fr: "Modernisation du site web (WordPress) et conception d'une carte à destination des collectivités (Photoshop).", en: "Website modernization (WordPress) and design of a map for local authorities (Photoshop)." },
      city: "Reims", lat: 49.2583, lng: 4.0317
    },
    {
      period: { fr: "Sep. – Déc. 2022", en: "Sep – Dec 2022" },
      title: { fr: "Développeur front-end", en: "Front-end Developer" },
      org: { fr: "HK-Tech · Reims", en: "HK-Tech · Reims" },
      desc: { fr: "Bases du développement front-end (HTML, CSS, JavaScript, Bootstrap), application météo (API OpenWeatherMap) et projet IA connecté à GPT.", en: "Front-end fundamentals (HTML, CSS, JavaScript, Bootstrap), a weather app (OpenWeatherMap API) and a GPT-connected AI project." },
      report: "assets/documents/report-hktech.pdf",
      city: "Reims", lat: 49.2583, lng: 4.0317
    },
    {
      period: { fr: "Nov. 2021 – Jan. 2022", en: "Nov 2021 – Jan 2022" },
      title: { fr: "Stagiaire réseau", en: "Network Intern" },
      org: { fr: "Koesio · Reims", en: "Koesio · Reims" },
      desc: { fr: "Mise en place d'une infrastructure serveur : Hyper-V, Active Directory, NAS, RAID. Première immersion dans les systèmes & réseaux.", en: "Setting up a server infrastructure: Hyper-V, Active Directory, NAS, RAID. First immersion in systems & networks." },
      report: "assets/documents/report-koesio.pdf",
      city: "Reims", lat: 49.2583, lng: 4.0317
    }
  ],

  /* --- Certifications --- */
  certifications: [
    { name: { fr: "IELTS (Anglais)", en: "IELTS (English)" }, org: "IELTS Official", year: { fr: "Septembre 2024", en: "September 2024" }, file: "assets/documents/certificate-ielts.pdf" },
    { name: { fr: "Bootcamp Développement Web", en: "Web Development Bootcamp" }, org: "Le Wagon", year: { fr: "2024", en: "2024" }, file: "assets/documents/certificate-le-wagon.pdf" },
    { name: { fr: "Permis B", en: "Driving licence (B)" }, org: "Auto-école Abel", year: { fr: "2023", en: "2023" } }
  ],

  /* --- Recommandations --- */
  recommendations: [
    {
      initials: "RD",
      name: "Rémi Deronzier",
      role: { fr: "Co-fondateur & CEO - Codilee", en: "Co-founder & CEO - Codilee" },
      relation: { fr: "M'a encadré · Stage Codilee · Juil. 2026", en: "Managed me · Codilee internship · Jul. 2026" },
      quote: {
        fr: "J'ai encadré Antoine pendant son stage chez Codilee, où il est intervenu comme développeur web sur deux de nos projets grand public. Ce que j'ai apprécié chez lui, c'est sa curiosité et son envie de comprendre l'écosystème dans son ensemble, au-delà de la simple ligne de code. Il a aussi su monter vite en compétence sur l'IA, notamment avec la méthode BMAD, pour coder plus efficacement. Antoine est sérieux et impliqué. Je le recommande vivement !",
        en: "I mentored Antoine during his internship at Codilee, where he worked as a web developer on two of our consumer-facing products. What I valued in him is his curiosity and his desire to understand the ecosystem as a whole, beyond the mere line of code. He also ramped up quickly on AI, notably with the BMAD method, to code more efficiently. Antoine is serious and committed. I highly recommend him!"
      }
    },
    {
      initials: "JS",
      name: "Jatin Singh",
      role: { fr: "Software Engineer - Codilee", en: "Software Engineer - Codilee" },
      relation: { fr: "A travaillé avec moi · Juin 2026", en: "Worked with me · June 2026" },
      quote: {
        fr: "J'ai eu le plaisir de travailler avec Antoine chez Codilee, et c'est le type de collègue que l'on espère avoir dans son équipe. Il est agréable et facile à collaborer, travailleur, et remarquablement compétent dans le domaine des technologies. Ce qui le distingue avant tout, c'est sa curiosité : il explore sans cesse de nouveaux outils et de nouvelles idées, et cette énergie tire vers le haut tout son entourage.",
        en: "I had the pleasure of working with Antoine at Codilee, and he's the kind of colleague you hope to have on your team. He's pleasant and easy to collaborate with, hardworking, and remarkably skilled with technology. What sets him apart above all is his curiosity: he constantly explores new tools and ideas, and that energy lifts everyone around him."
      }
    },
    {
      initials: "HS",
      name: "Hassan Serhan",
      role: { fr: "DevOps Engineer · Finaliste Master Dev France", en: "DevOps Engineer · Master Dev France Finalist" },
      relation: { fr: "M'a encadré · Stage HK-Tech · Nov. 2023", en: "Managed me · HK-Tech internship · Nov. 2023" },
      quote: {
        fr: "J'ai eu le plaisir de travailler avec Antoine lors de son stage en développement, où il a démontré un engagement et une passion remarquables pour l'apprentissage des technologies web (HTML, CSS, JavaScript, Bootstrap). Il a acquis des compétences techniques solides tout en montrant une grande capacité d'adaptation et un esprit d'équipe exceptionnel. Je le recommande vivement à tout employeur : son avenir dans la tech est prometteur.",
        en: "I had the pleasure of working with Antoine during his development internship, where he showed remarkable commitment and passion for learning web technologies (HTML, CSS, JavaScript, Bootstrap). He gained solid technical skills while demonstrating great adaptability and exceptional team spirit. I highly recommend him to any employer: his future in tech is promising."
      }
    }
  ],

  /* --- Langues --- */
  languages: [
    { name: { fr: "🇬🇧 Anglais", en: "🇬🇧 English" }, level: { fr: "Professionnel · IELTS", en: "Professional · IELTS" }, value: 75, desc: { fr: "Communication professionnelle et technique. Certifié IELTS.", en: "Professional and technical communication. IELTS certified." } },
    { name: { fr: "🇫🇷 Français", en: "🇫🇷 French" }, level: { fr: "Langue maternelle", en: "Native" }, value: 100, desc: { fr: "Maîtrise complète à l'écrit comme à l'oral.", en: "Full written and spoken proficiency." } }
  ]
};
