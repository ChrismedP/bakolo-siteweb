import { CampaignResult } from '@/types'

export const campaignResults: CampaignResult[] = [
  {
    id: 'saas-scaling',
    name: 'SaaS Scaling V2',
    icon: 'rocket_launch',
    iconColor: 'blue',
    leads: 12402,
    conversionRate: 14.2,
    roi: 8.4
  },
  {
    id: 'ecom-global',
    name: 'E-com Global',
    icon: 'shopping_cart',
    iconColor: 'purple',
    leads: 45119,
    conversionRate: 9.8,
    roi: 12.1
  },
  {
    id: 'b2b-lead-engine',
    name: 'B2B Lead Engine',
    icon: 'hub',
    iconColor: 'orange',
    leads: 3124,
    conversionRate: 22.4,
    roi: 6.2
  }
]

export const globalMetrics = {
  revenueManaged: '$142M',
  avgRoasGrowth: '+312%',
  campaigns: [
    { label: 'Campaign', leads: 'Leads', conversion: 'Conv. Rate', roi: 'ROI' }
  ]
}