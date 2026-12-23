export interface ProjectImage {
  src: string
  alt: string
  /** true tant que l’image est un visuel temporaire */
  placeholder?: boolean
}
export interface ProjectChallenge {
  title: string
  problem: string
  solution: string
}

export interface ProjectArea {
  title: string
  items: string[]
}

export interface ProjectDetail {
  role?: string
  period?: string
  context?: string
  /** Phrase d’introduction de ma contribution */
  contributionSummary?: string
  /** Périmètre fonctionnel, regroupé par espace */
  areas?: ProjectArea[]
  /** Responsabilités techniques */
  contributions?: string[]
  challenges?: ProjectChallenge[]
  results?: string[]
  learnings?: string[]
}

export interface PortfolioProject {
  /** Identifiant dans l’URL : /projets/kapi */
  slug: string
  name: string
  category: string
  description: string
  technologies: string[]
  url: string
  image: ProjectImage
  /** Points clés affichés dans « En bref » */
  features?: string[]
  summary?: string
  detail?: ProjectDetail
}

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: 'kapi',
    name: 'KAPI',
    category: 'Application web',
    summary:
      'Gérer les membres, les cotisations et les opérations financières d’une association ou d’une tontine.',
    description:
      'KAPI est une application web conçue pour faciliter la gestion des associations, des groupes d’épargne et des tontines. Elle centralise les membres, les cotisations et les opérations financières afin de rendre leur suivi plus organisé et transparent.',
    technologies: ['Vue 3', 'TypeScript', 'Pinia', 'Hey API', 'OpenAPI', 'API REST'],
    url: 'https://kapi.cm/',
    image: {
      src: 'Junior.png',
      alt: 'DONGMO Junior devant un ordinateur. Visuel temporaire, capture de KAPI à ajouter.',
      placeholder: true,
    },
    features: [
      'Gestion des membres d’une association, d’un groupe d’épargne ou d’une tontine',
      'Suivi des cotisations',
      'Suivi des opérations financières, pour un fonctionnement plus transparent',
    ],
    detail: {
      role: 'Développeur frontend',
      context:
        'Projet développé au sein d’une entreprise. Je suis intervenu sur la partie frontend, en lien avec les services backend décrits par des contrats OpenAPI.',
      contributionSummary:
        'J’ai participé au développement frontend de KAPI, une application web dédiée à la gestion des associations et des groupes d’épargne. Mon intervention couvre la conception et l’intégration de plusieurs fonctionnalités métier, depuis les interfaces utilisateur jusqu’à leur connexion aux services backend.',
      areas: [
        {
          title: 'Interface publique et découverte du service',
          items: [
            'Landing page',
            'Section « Comment ça marche »',
            'Présentation des tarifs',
            'FAQ',
          ],
        },
        {
          title: 'Compte utilisateur et paramètres',
          items: [
            'Consultation et modification du profil',
            'Changement du mot de passe',
            'Déconnexion',
            'Changement de langue lorsque l’utilisateur est connecté',
          ],
        },
        {
          title: 'Création et administration d’une association',
          items: [
            'Création d’une association',
            'Consultation des détails',
            'Modification des informations',
            'Gestion des membres',
            'Affichage paginé de la liste des membres',
            'Gestion des rôles au sein de l’association',
          ],
        },
        {
          title: 'Adhésion et gestion des demandes',
          items: [
            'Génération et partage d’un lien d’adhésion',
            'Soumission d’une demande d’adhésion via ce lien',
            'Consultation et gestion des demandes reçues',
            'Ajout de membres à partir du parcours d’adhésion',
          ],
        },
        {
          title: 'Opérations financières',
          items: [
            'Consultation de l’historique des transactions',
            'Consultation du portefeuille et de ses transactions',
            'Soumission de demandes de crédit',
          ],
        },
      ],
      contributions: [
        'Exploitation des contrats OpenAPI et génération des clients API avec Hey API',
        'Intégration des requêtes REST et communication avec les services backend',
        'Gestion des états applicatifs avec Pinia lorsque nécessaire',
        'Validation des formulaires et gestion des soumissions',
        'Gestion des erreurs, des états de chargement et des retours utilisateur',
        'Adaptation de l’affichage en fonction des données et des réponses de l’API',
      ],
      challenges: [
        {
          title: 'Diagnostic des erreurs d’intégration API',
          problem:
            'Certaines fonctionnalités ne se comportaient pas comme prévu lors des échanges avec le backend.',
          solution:
            'Analyse des requêtes, des réponses de l’API et des erreurs retournées pour identifier l’origine des problèmes, puis adaptation du traitement côté frontend.',
        },
        {
          title: 'Écarts entre staging et production',
          problem:
            'Des fonctionnalités pouvaient fonctionner correctement en staging mais se comporter différemment en production.',
          solution:
            'Vérifications supplémentaires pour identifier les différences de configuration, de données ou de comportement entre les environnements.',
        },
        {
          title: 'États de l’interface et retours utilisateur',
          problem:
            'Chaque opération avait plusieurs états à gérer : chargement, succès, erreur et absence de données.',
          solution:
            'Affichage cohérent de chaque état, avec un retour compréhensible pour l’utilisateur.',
        },
        {
          title: 'Fiabilité des formulaires et des opérations',
          problem:
            'Les formulaires et les opérations métier demandaient une attention particulière à la validation des données et au traitement des réponses du serveur.',
          solution:
            'Validation des données, traitement des réponses du serveur et gestion des erreurs pour éviter les comportements inattendus.',
        },
      ],
      learnings: [
        'Une méthode de diagnostic plus solide face aux erreurs d’intégration',
        'L’analyse des échanges entre le frontend et le backend',
        'Une plus grande rigueur dans la vérification des fonctionnalités',
      ],
    },
  },
  {
    slug: 'lifekora',
    name: 'LifeKora',
    category: 'Plateforme web — Don de sang',
    description:
      'LifeKora est une plateforme numérique dédiée au don de sang. Elle facilite la mise en relation entre donneurs, personnes ayant besoin de sang et établissements de santé, afin d’améliorer la coordination des dons.',
    technologies: ['Vue 3', 'TypeScript', 'Pinia'],
    url: 'https://life-kora.com/',
    image: {
      src: 'Junior.png',
      alt: 'DONGMO Junior devant un ordinateur. Visuel temporaire, capture de LifeKora à ajouter.',
      placeholder: true,
    },
    features: [
      'Mise en relation des donneurs de sang',
      'Mise en relation avec les personnes qui ont besoin de sang',
      'Coordination avec les établissements de santé',
    ],
    detail: {},
  },
  {
    slug: 'kaboasi',
    name: 'Kaboasi',
    category: 'Site web vitrine',
    description:
      'Kaboasi est un site web de présentation d’une entreprise spécialisée dans la valorisation des produits naturels africains, notamment le cacao et le karité. Il présente son entreprise, ses produits et son savoir-faire.',
    technologies: ['WordPress'],
    url: 'https://kaboasi.com/',
    image: {
      src: 'Junior.png',
      alt: 'DONGMO Junior devant un ordinateur. Visuel temporaire, capture de Kaboasi à ajouter.',
      placeholder: true,
    },
    features: [
      'Présentation de l’entreprise',
      'Présentation des produits : cacao et karité',
      'Mise en avant du savoir-faire',
    ],
    detail: {},
  },
]

export const getProjectBySlug = (slug: string): PortfolioProject | undefined =>
  portfolioProjects.find((project) => project.slug === slug)

export const localizeProject = (
  project: PortfolioProject,
  translateMessages: (key: string) => unknown,
): PortfolioProject => {
  const localized = translateMessages(`projects.items.${project.slug}`)
  if (!localized || typeof localized !== 'object') return project
  const messages = localized as Partial<PortfolioProject> & { imageAlt?: string }
  return {
    ...project,
    category: messages.category ?? project.category,
    summary: messages.summary ?? project.summary,
    description: messages.description ?? project.description,
    features: messages.features ?? project.features,
    image: { ...project.image, alt: messages.imageAlt ?? project.image.alt },
    detail: project.detail ? { ...project.detail, ...messages } : project.detail,
  }
}
