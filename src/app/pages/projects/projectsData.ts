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
    technologies: [
      'Vue 3',
      'TypeScript',
      'Vue Router',
      'Pinia',
      'TanStack Vue Query',
      'Tailwind CSS',
      'DaisyUI',
      'Hey API',
      'OpenAPI',
      'API REST',
      'Playwright',
      'Vitest',
    ],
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
      'LifeKora est une plateforme web dédiée au don de sang. Elle facilite la mise en relation entre les donneurs, les personnes ayant besoin de sang et les établissements de collecte afin d’améliorer la coordination des demandes, des dons et des rendez-vous.',
    technologies: [
      'Vue 3',
      'TypeScript',
      'Vue Router',
      'Pinia',
      'TanStack Vue Query',
      'Tailwind CSS',
      'DaisyUI',
      'Hey API',
      'Playwright',
      'Vitest',
    ],
    url: 'https://life-kora.com/',
    image: {
      src: 'Junior.png',
      alt: 'DONGMO Junior devant un ordinateur. Visuel temporaire, capture de LifeKora à ajouter.',
      placeholder: true,
    },
    features: [
      'Consultation et publication de demandes urgentes de don de sang',
      'Consultation des donneurs et des établissements de collecte',
      'Gestion des rendez-vous et des notifications liées aux dons',
    ],
    detail: {
      role: 'Développeur frontend',
      context:
        'Projet développé au sein d’une équipe de six personnes composée de trois développeurs frontend et de trois développeurs backend. Je suis intervenu sur la partie frontend, en lien avec les services backend exposés par des API REST.',
      contributionSummary:
        'J’ai participé au développement frontend de LifeKora, une plateforme web dédiée au don de sang. Mon intervention couvre plusieurs interfaces métier, leur connexion aux services backend ainsi que la gestion des données, des notifications et des états de l’application.',
      areas: [
        {
          title: 'Comptes et profils',
          items: [
            'Participation aux interfaces d’inscription, de connexion et de déconnexion',
            'Gestion et modification des profils utilisateurs et donneurs',
            'Prise en compte des comptes bloqués',
          ],
        },
        {
          title: 'Gestion des donneurs',
          items: [
            'Récupération et affichage de la liste des donneurs',
            'Suppression de donneurs dans l’espace administrateur',
          ],
        },
        {
          title: 'Demandes de don et urgences',
          items: [
            'Création et publication de demandes de don',
            'Consultation des urgences récentes',
            'Intégration du parcours permettant à un donneur de proposer son aide',
          ],
        },
        {
          title: 'Administration des utilisateurs',
          items: [
            'Récupération de la liste des utilisateurs pour l’administration',
            'Exploitation des informations de rôle présentes dans les données récupérées',
            'Intégration du blocage d’un donneur',
          ],
        },
        {
          title: 'Notifications et correspondance des groupes sanguins',
          items: [
            'Notifications liées aux dons, aux urgences et aux rendez-vous',
            'Vérification frontend de l’égalité entre le groupe sanguin du donneur connecté et celui demandé dans une urgence',
            'Affichage d’une notification et d’une animation de cœur lorsqu’une correspondance de données est détectée',
          ],
        },
      ],
      contributions: [
        'Intégration des services REST et des clients API générés avec Hey API',
        'Gestion des requêtes, des mutations et des états asynchrones avec TanStack Vue Query',
        'Gestion des formulaires et de la validation des données',
        'Adaptation de l’affichage selon les données reçues et le statut des comptes',
        'Participation à l’affichage des statistiques de la plateforme',
        'Participation aux tests, aux corrections de bugs et aux améliorations du frontend',
      ],
      challenges: [
        {
          title: 'Conflit de versions Tailwind CSS',
          problem:
            'Le projet présentait un écart de versions entre Tailwind CSS et son intégration Vite. Cette situation pouvait provoquer des différences de rendu des styles selon les appareils et les navigateurs.',
          solution:
            'Inspection du package.json pour identifier les versions utilisées, puis analyse de l’historique Git, qui documente une mise à jour vers une configuration cohérente. Cette résolution s’inscrivait dans un travail d’équipe et ne peut pas être présentée comme une intervention réalisée seul.',
        },
        {
          title: 'Mise en place des tests Playwright',
          problem:
            'La mise en place et l’exécution des tests E2E ont demandé une attention particulière à la configuration de l’environnement, aux routes testées et aux données utilisées par les scénarios.',
          solution:
            'Analyse de la configuration Playwright, des fixtures, des mocks et des scénarios E2E afin de vérifier les parcours frontend et de contribuer aux tests et aux corrections nécessaires.',
        },
      ],
      results: [
        'Participation à un projet frontend livré et disponible en production',
        'Contribution aux phases de tests, aux corrections de bugs et aux améliorations du produit',
        'Présentation du projet final au responsable lors de deux réunions Google Meet',
      ],
      learnings: [
        'Renforcement des compétences en développement frontend avec Vue.js et TypeScript',
        'Intégration d’API REST et gestion des requêtes et des états asynchrones',
        'Gestion des formulaires, des notifications et des retours utilisateur',
        'Collaboration avec des développeurs backend autour des contrats et des services API',
        'Développement d’une méthode plus rigoureuse pour diagnostiquer les problèmes techniques',
      ],
    },
  },
  {
    slug: 'kaboasi',
    name: 'Kaboasi',
    category: 'Site web vitrine',
    description:
      'Kaboasi est un site web de présentation d’une entreprise spécialisée dans la valorisation des produits naturels africains, notamment le cacao et le karité. Il présente son entreprise, ses produits et son savoir-faire.',
    technologies: ['WordPress', 'Enfold', 'HTML', 'CSS', 'JavaScript'],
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
    detail: {
      role: 'Développeur web',
      context:
        'Projet réalisé pour E&M KANA SARL, représentée par Roméo KANA. Kaboasi est un site vitrine WordPress consacré à la présentation d’une entreprise qui valorise des produits naturels africains, notamment le cacao, le karité et différentes gammes alimentaires et cosmétiques.',
      contributionSummary:
        'J’ai pris en charge une grande partie de la réalisation du site Kaboasi, depuis la configuration de WordPress jusqu’à la personnalisation du thème, la création des pages, l’intégration des contenus et le développement de sections personnalisées adaptées aux besoins de l’entreprise.',
      areas: [
        {
          title: 'Configuration et mise en place',
          items: [
            'Installation et configuration de WordPress',
            'Configuration générale du site',
            'Organisation de la structure des pages et des sections',
            'Préparation de l’environnement de publication',
          ],
        },
        {
          title: 'Personnalisation du site',
          items: [
            'Personnalisation du thème Enfold',
            'Adaptation de l’identité visuelle de Kaboasi',
            'Création et organisation des pages',
            'Personnalisation des sections et des mises en page',
          ],
        },
        {
          title: 'Catalogue de produits',
          items: [
            'Intégration des produits et de leurs images',
            'Organisation des gammes alimentaires et cosmétiques',
            'Intégration des descriptions et des informations disponibles',
            'Présentation détaillée des produits',
          ],
        },
        {
          title: 'Développements personnalisés',
          items: [
            'Création de cartes produits interactives',
            'Développement d’une modale réutilisable de détail produit',
            'Affichage conditionnel des informations disponibles',
            'Gestion des variantes, formats et prix',
            'Création de liens WhatsApp contextualisés avec choix du contact au Cameroun ou en Allemagne',
            'Gestion du focus clavier et fermeture de la modale avec la touche Escape',
            'Adaptation responsive des cartes et des modales',
          ],
        },
        {
          title: 'Contenus et améliorations',
          items: [
            'Intégration des contenus et des images fournis',
            'Organisation des informations de l’entreprise et des produits',
            'Ajustements visuels',
            'Corrections et améliorations selon les retours du client',
          ],
        },
      ],
      contributions: [
        'Configuration et administration d’un site WordPress',
        'Personnalisation du thème Enfold et de l’identité visuelle du site',
        'Intégration de contenus, d’images et de données produits',
        'Développement de sections HTML, CSS et JavaScript personnalisées',
        'Structuration d’un catalogue de produits avec des informations variables',
        'Intégration de fonctionnalités de contact et de liens WhatsApp',
        'Adaptation responsive et amélioration progressive des interfaces',
      ],
      challenges: [
        {
          title: 'Personnalisation de WordPress',
          problem:
            'Le site devait conserver la souplesse d’un thème existant tout en adoptant une identité visuelle cohérente avec l’univers naturel et africain de Kaboasi.',
          solution:
            'Personnalisation du thème Enfold, adaptation des sections et organisation des contenus afin de répondre aux besoins spécifiques de l’entreprise.',
        },
        {
          title: 'Structuration du catalogue de produits',
          problem:
            'Les produits ne comportaient pas tous les mêmes informations : variantes, formats, prix, préparation, disponibilité ou informations de vente en gros.',
          solution:
            'Mise en place d’une présentation réutilisable capable d’afficher uniquement les informations disponibles pour chaque produit, notamment dans une modale de détail.',
        },
        {
          title: 'Responsive et interactions personnalisées',
          problem:
            'Les cartes produits et les modales devaient rester lisibles et utilisables sur mobile comme sur ordinateur.',
          solution:
            'Utilisation d’une grille adaptative, d’images flexibles et d’une gestion spécifique du focus, du défilement et de la fermeture des modales.',
        },
      ],
      results: [
        'Réalisation d’un site vitrine WordPress pour E&M KANA SARL',
        'Mise en place d’une présentation structurée de l’entreprise et de ses gammes de produits',
        'Intégration d’un catalogue, de contenus éditoriaux et de possibilités de contact',
        'Participation aux corrections et améliorations demandées par le client',
      ],
      learnings: [
        'Configuration et personnalisation d’un site WordPress',
        'Adaptation d’un thème aux besoins spécifiques d’une marque',
        'Réalisation d’un site vitrine professionnel avec catalogue de produits',
        'Développement de sections HTML, CSS et JavaScript personnalisées',
        'Conception d’interactions responsive et intégration de WhatsApp',
        'Prise en compte progressive des besoins et des retours d’un client',
      ],
    },
  },
]

export const getProjectBySlug = (slug: string): PortfolioProject | undefined =>
  portfolioProjects.find((project) => project.slug === slug)

/**
 * Nœud brut renvoyé par vue-i18n `tm()` : chaîne, tableau, objet,
 * ou fonction compilée selon le mode de build.
 */
type MessageNode = unknown

const resolveMessageRecord = (value: MessageNode): Record<string, MessageNode> | undefined => {
  if (typeof value === 'function') return resolveMessageRecord((value as () => MessageNode)())
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined
  return value as Record<string, MessageNode>
}

const resolveMessageText = (value: MessageNode): string | undefined => {
  if (typeof value === 'function') return resolveMessageText((value as () => MessageNode)())
  return typeof value === 'string' ? value : undefined
}

const resolveMessageList = (value: MessageNode): string[] | undefined => {
  if (!Array.isArray(value)) return undefined
  const items: string[] = []
  for (const entry of value) {
    const text = resolveMessageText(entry)
    if (text === undefined) return undefined
    items.push(text)
  }
  return items
}

const resolveLocalizedAreas = (value: MessageNode): ProjectArea[] | undefined => {
  if (!Array.isArray(value)) return undefined
  const areas: ProjectArea[] = []
  for (const entry of value) {
    const record = resolveMessageRecord(entry)
    const title = record ? resolveMessageText(record['title']) : undefined
    const items = record ? resolveMessageList(record['items']) : undefined
    if (!title || !items) return undefined
    areas.push({ title, items })
  }
  return areas
}

const resolveLocalizedChallenges = (value: MessageNode): ProjectChallenge[] | undefined => {
  if (!Array.isArray(value)) return undefined
  const challenges: ProjectChallenge[] = []
  for (const entry of value) {
    const record = resolveMessageRecord(entry)
    const title = record ? resolveMessageText(record['title']) : undefined
    const problem = record ? resolveMessageText(record['problem']) : undefined
    const solution = record ? resolveMessageText(record['solution']) : undefined
    if (!title || !problem || !solution) return undefined
    challenges.push({ title, problem, solution })
  }
  return challenges
}

export const localizeProject = (
  project: PortfolioProject,
  resolveMessages: (key: string) => MessageNode,
): PortfolioProject => {
  const localized = resolveMessageRecord(resolveMessages(`projects.items.${project.slug}`))
  if (!localized) return project

  const category = resolveMessageText(localized['category'])
  const summary = resolveMessageText(localized['summary'])
  const description = resolveMessageText(localized['description'])
  const imageAlt = resolveMessageText(localized['imageAlt'])
  const features = resolveMessageList(localized['features'])

  const detailPatch: Partial<ProjectDetail> = {}
  const role = resolveMessageText(localized['role'])
  const context = resolveMessageText(localized['context'])
  const contributionSummary = resolveMessageText(localized['contributionSummary'])
  const areas = resolveLocalizedAreas(localized['areas'])
  const contributions = resolveMessageList(localized['contributions'])
  const challenges = resolveLocalizedChallenges(localized['challenges'])
  const results = resolveMessageList(localized['results'])
  const learnings = resolveMessageList(localized['learnings'])
  if (role !== undefined) detailPatch.role = role
  if (context !== undefined) detailPatch.context = context
  if (contributionSummary !== undefined) detailPatch.contributionSummary = contributionSummary
  if (areas !== undefined) detailPatch.areas = areas
  if (contributions !== undefined) detailPatch.contributions = contributions
  if (challenges !== undefined) detailPatch.challenges = challenges
  if (results !== undefined) detailPatch.results = results
  if (learnings !== undefined) detailPatch.learnings = learnings

  const detail = project.detail
    ? { ...project.detail, ...detailPatch }
    : Object.keys(detailPatch).length > 0
      ? { ...detailPatch }
      : project.detail

  return {
    ...project,
    category: category ?? project.category,
    summary: summary ?? project.summary,
    description: description ?? project.description,
    features: features ?? project.features,
    image: { ...project.image, alt: imageAlt ?? project.image.alt },
    detail,
  }
}
