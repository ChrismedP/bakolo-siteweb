import { MarketingService } from '@/types'

export const marketingServices: MarketingService[] = [
  {
    id: 'email-marketing',
    title: 'Email Marketing Pro',
    description: 'Automated sequences & hyper-personalization at scale. We build systems that communicate while you sleep.',
    icon: 'alternate_email',
    iconColor: 'blue',
    size: 'full',
    features: [
      'Behavioural Triggering',
      'Dynamic Content Injection',
      'A/B Testing Automation'
    ]
  },
  {
    id: 'social-velocity',
    title: 'Social Velocity',
    description: 'Dominating the feed with high-frequency, high-impact content and community engineering.',
    icon: 'hub',
    iconColor: 'purple',
    size: 'half',
    features: []
  },
  {
    id: 'global-strategy',
    title: 'Global Digital Strategy',
    description: 'We don\'t just run ads; we architect ecosystems. Cross-channel synergy and scalable infrastructure built for $10M+ ARR trajectories.',
    icon: 'map',
    iconColor: 'emerald',
    size: 'full',
    features: [
      'Infrastructure Audit',
      'Growth Stacking',
      'AI Optimization'
    ]
  }
]

export const servicePhases = [
  { phase: 'Phase 01', title: 'Infrastructure Audit' },
  { phase: 'Phase 02', title: 'Growth Stacking' },
  { phase: 'Phase 03', title: 'AI Optimization' }
]