import { PricingPlan } from '@/types'

export const pricingPlans: PricingPlan[] = [
  {
    id: 'digital-start',
    name: 'Digital Start',
    description: 'Foundational presence',
    price: 1499,
    period: 'mo',
    features: [
      { name: 'Basic Cloud Migration', included: true },
      { name: 'Website Modernization', included: true },
      { name: 'Social Media Setup', included: true },
      { name: 'AI Automation', included: false },
    ],
    buttonText: 'Choose Plan',
    buttonVariant: 'outline',
  },
  {
    id: 'business-automation',
    name: 'Business Automation',
    description: 'Advanced efficiency',
    price: 3999,
    period: 'mo',
    isPopular: true,
    features: [
      { name: 'Full AI Workflow Integration', included: true },
      { name: 'Advanced Data Analytics', included: true },
      { name: 'Automated Marketing Funnels', included: true },
      { name: 'Monthly Team Training', included: true },
    ],
    buttonText: 'Start Now',
    buttonVariant: 'primary',
  },
  {
    id: 'transformation-totale',
    name: 'Transformation Totale',
    description: 'Enterprise ecosystem',
    price: 'Custom',
    period: 'quote',
    features: [
      { name: 'Custom LLM Development', included: true },
      { name: '24/7 Dedicated Support', included: true },
      { name: 'Full Digital Infrastructure', included: true },
      { name: 'Executive Strategy Coaching', included: true },
    ],
    buttonText: 'Contact Sales',
    buttonVariant: 'outline',
  },
]