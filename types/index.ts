export interface NavItem {
  label: string
  href: string
}

export interface Pillar {
  id: string
  icon: string
  title: string
  description: string
}

export interface PricingPlan {
  id: string
  name: string
  description: string
  price: string | number
  period?: string
  isPopular?: boolean
  features: Array<{
    name: string
    included: boolean
  }>
  buttonText: string
  buttonVariant: 'primary' | 'secondary' | 'outline'
}

export interface Partner {
  id: string
  name: string
  logo: string
}

export interface FooterLink {
  label: string
  href: string
}

export interface FooterSection {
  title: string
  links: FooterLink[]
}

// ... existing types ...

export interface Course {
  id: string
  title: string
  description: string
  icon: string
  iconColor: string
  level: 'Débutant' | 'Intermédiaire' | 'Expert'
  duration: number // en heures
  category: string
  features: string[]
  badge?: string
}

export interface CalendarEvent {
  id: string
  title: string
  date: Date
  month: string
  day: number
  location: string
  availableSeats?: number
  isFull: boolean
  duration: string
  type: 'presentiel' | 'en ligne' | 'hybride'
}

export interface Category {
  id: string
  name: string
  slug: string
}

export interface TrainingRequest {
  name: string
  company: string
  email: string
  message: string
}

// ... existing types ...

export interface MarketingService {
  id: string
  title: string
  description: string
  icon: string
  iconColor: string
  features: string[]
  size?: 'full' | 'half' | 'third'
  visual?: React.ReactNode
}

export interface CampaignResult {
  id: string
  name: string
  icon: string
  iconColor: string
  leads: number
  conversionRate: number
  roi: number
}

export interface MetricData {
  label: string
  value: string | number
  color?: 'white' | 'accent' | 'emerald'
  suffix?: string
}

export interface AIMetrics {
  confidence: number
  leadScore: string
  roas: number
}