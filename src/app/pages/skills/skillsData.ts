export interface SkillTechnology {
  name: string
  detail?: string
}

export interface SkillCategory {
  id: string
  title: string
  description: string
  technologies: SkillTechnology[]
}

export const frontendHighlights = ['Vue.js', 'React.js', 'Nuxt.js']

export const frontendTechnologies = ['JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Pinia']

export const skillCategories: SkillCategory[] = [
  {
    id: 'cms',
    title: 'CMS et création de sites web',
    description:
      'Je réalise également des sites web avec des systèmes de gestion de contenu, notamment pour répondre aux besoins de présentation d’activités, de publication de contenus et de commerce en ligne.',
    technologies: [{ name: 'WordPress' }, { name: 'Enfold' }, { name: 'Elementor' }, { name: 'PrestaShop' }],
  },
  {
    id: 'api',
    title: 'API et intégration',
    description:
      'J’intègre des API pour permettre aux applications de communiquer avec leurs services backend. J’utilise les mécanismes de requêtes HTTP et des outils de génération de clients pour structurer et faciliter les échanges de données.',
    technologies: [
      { name: 'Axios', detail: 'Requêtes HTTP' },
      { name: 'Fetch API', detail: 'Requêtes HTTP natives du navigateur' },
      { name: 'OpenAPI', detail: 'Spécifications décrites dans des fichiers openapi.yaml' },
      { name: 'Hey API', detail: 'Génération de clients et services depuis les spécifications OpenAPI' },
    ],
  },
  {
    id: 'environment',
    title: 'Environnement et collaboration',
    description:
      'Je travaille avec des outils de gestion de versions, de collaboration et d’environnement de développement pour organiser mon travail et participer au développement de projets en équipe.',
    technologies: [
      { name: 'Git', detail: 'Gestion de versions' },
      { name: 'GitHub', detail: 'Collaboration autour du code' },
      { name: 'Jira', detail: 'Suivi et organisation du travail' },
      { name: 'Visual Studio Code', detail: 'Environnement de développement' },
      { name: 'WebStorm', detail: 'Environnement de développement' },
      { name: 'Linux', detail: 'Environnement de travail' },
      { name: 'Docker', detail: 'Conteneurisation' },
      { name: 'Jenkins', detail: 'Processus d’intégration et de déploiement continus' },
      { name: 'Grafana', detail: 'Consultation des logs' },
      { name: 'Keycloak', detail: 'Gestion de l’authentification et des identités' },
    ],
  },
  {
    id: 'quality',
    title: 'Tests et qualité du code',
    description:
      'Je porte une attention particulière à la fiabilité et à la maintenabilité du code. J’utilise des outils de tests et d’analyse pour détecter les erreurs, vérifier le comportement des applications et maintenir des conventions de développement cohérentes.',
    technologies: [
      { name: 'Jest' },
      { name: 'Vitest' },
      { name: 'Playwright' },
      { name: 'ESLint' },
      { name: 'Prettier' },
    ],
  },
]
