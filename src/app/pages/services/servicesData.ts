export interface ServiceInfoCardData {
  title: string
  description: string
  tags?: string[]
  pointLabel?: string
  points?: string[]
}

export const developmentServices: ServiceInfoCardData[] = [
  {
    title: 'Développement d’applications web',
    description:
      'Conception et développement d’interfaces et d’applications web modernes, adaptées aux besoins du projet et pensées pour offrir une expérience utilisateur claire et fluide.',
    tags: ['Vue.js', 'React.js', 'Nuxt.js', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Création de sites avec WordPress',
    description:
      'Création de sites web professionnels pour présenter une activité, une organisation, des services ou publier du contenu.',
    pointLabel: 'Types de sites',
    points: ['Sites vitrines', 'Sites institutionnels', 'Blogs', 'Sites de présentation d’activités'],
    tags: ['WordPress', 'Enfold', 'Elementor'],
  },
  {
    title: 'Création de boutiques en ligne',
    description:
      'Mise en place de boutiques en ligne pour présenter un catalogue, organiser les produits et proposer une expérience d’achat adaptée à une activité commerciale.',
    pointLabel: 'Selon les besoins du projet',
    points: [
      'Configuration de la boutique',
      'Organisation du catalogue',
      'Présentation des produits',
      'Fonctionnalités e-commerce adaptées',
    ],
    tags: ['PrestaShop'],
  },
  {
    title: 'Intégration et amélioration d’applications',
    description:
      'Intervention sur des applications web existantes pour intégrer des API, améliorer les interfaces, corriger des anomalies et faire évoluer certaines fonctionnalités.',
    tags: ['Axios', 'Fetch API', 'OpenAPI', 'Hey API'],
  },
]

export const learnerProfiles = [
  'Débutants',
  'Étudiants',
  'Personnes en reconversion',
  'Développeurs souhaitant consolider leurs bases',
]

export const learningFormats = ['Accompagnement individuel', 'Accompagnement en petit groupe']

export const learningDomains: ServiceInfoCardData[] = [
  {
    title: 'Développement frontend',
    description: 'Apprendre les bases et structurer des interfaces web étape par étape.',
    tags: ['HTML et CSS', 'JavaScript', 'TypeScript', 'Vue.js', 'React.js', 'Projets frontend'],
  },
  {
    title: 'WordPress et création de sites',
    description: 'Découvrir WordPress et pratiquer la création et la personnalisation de pages web.',
    tags: ['WordPress', 'Enfold', 'Elementor', 'Installation', 'Configuration', 'Création de pages'],
  },
  {
    title: 'Outils du développeur',
    description: 'Se familiariser avec les outils utilisés pour organiser le développement au quotidien.',
    tags: ['Visual Studio Code', 'Git et GitHub', 'Linux', 'Docker', 'Gestion des versions'],
  },
  {
    title: 'Projets pratiques et initiation au DevOps',
    description:
      'Mettre en pratique les notions apprises, construire un portfolio et découvrir les principes du déploiement.',
    tags: [
      'Projets personnels',
      'Organisation du code',
      'Bonnes pratiques',
      'Portfolio',
      'Découverte du DevOps',
      'Initiation au déploiement',
    ],
  },
]

export const learningSteps = [
  'Comprendre vos objectifs et votre niveau actuel.',
  'Définir un parcours d’apprentissage adapté.',
  'Apprendre les notions essentielles et pratiquer avec des exercices.',
  'Réaliser des projets concrets.',
  'Faire le point sur les progrès et identifier les prochaines étapes.',
]
