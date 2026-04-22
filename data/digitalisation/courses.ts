import { Course } from '@/types'

export const courses: Course[] = [
  {
    id: 'prompt-engineering',
    title: 'Prompt Engineering Masterclass',
    description: "Maîtrisez l'art de communiquer avec les LLMs pour automatiser vos workflows métier et booster votre productivité.",
    icon: 'psychology',
    iconColor: 'accent',
    level: 'Intermédiaire',
    duration: 24,
    category: 'ia-data',
    features: [
      'Structuration de prompts complexes',
      'Utilisation des APIs OpenAI & Anthropic'
    ]
  },
  {
    id: 'nextjs-fullstack',
    title: 'Développement Web Fullstack Next.js',
    description: 'Apprenez à bâtir des applications performantes, scalables et sécurisées avec l\'écosystème React le plus moderne.',
    icon: 'code',
    iconColor: 'blue',
    level: 'Expert',
    duration: 40,
    category: 'it-dev',
    features: [
      'Server Components & Actions',
      'Déploiement sur infrastructure Cloud'
    ]
  },
  {
    id: 'data-strategy',
    title: 'Data-Driven Business Strategy',
    description: 'Prenez des décisions éclairées en apprenant à collecter, analyser et visualiser vos données business clés.',
    icon: 'query_stats',
    iconColor: 'green',
    level: 'Débutant',
    duration: 16,
    category: 'digital-business',
    features: [
      'Tableaux de bord Looker Studio',
      'Indicateurs de performance (KPI)'
    ]
  },
  {
    id: 'cloud-architecture',
    title: 'Architecture Cloud AWS & Azure',
    description: 'Maîtrisez les fondamentaux de l\'architecture cloud et déployez des solutions scalables.',
    icon: 'cloud',
    iconColor: 'orange',
    level: 'Intermédiaire',
    duration: 35,
    category: 'it-dev',
    features: [
      'Conception d\'architectures cloud',
      'Sécurité et conformité'
    ]
  },
  {
    id: 'generative-ai-rh',
    title: 'IA Générative pour les RH',
    description: 'Utilisez l\'IA pour optimiser vos processus RH, du recrutement à la gestion des talents.',
    icon: 'badge',
    iconColor: 'purple',
    level: 'Débutant',
    duration: 14,
    category: 'ai-data',
    features: [
      'Automatisation des tâches RH',
      'Analyse prédictive des talents'
    ]
  },
  {
    id: 'cybersecurity-managers',
    title: 'Cyber-sécurité pour Managers',
    description: 'Comprenez les enjeux de la sécurité informatique et protégez votre organisation.',
    icon: 'security',
    iconColor: 'red',
    level: 'Intermédiaire',
    duration: 21,
    category: 'digital-business',
    features: [
      'Gestion des risques',
      'Conformité RGPD'
    ]
  }
]