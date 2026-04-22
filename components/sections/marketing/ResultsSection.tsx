'use client'

import { campaignResults } from '@/data/marketing/results'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { Icon } from '@/components/shared/Icon'
import { cn } from '@/utils/cn'

export function ResultsSection() {
  const getIconColorClass = (color: string) => {
    const colors: Record<string, string> = {
      blue: 'text-blue-400 bg-blue-500/20',
      purple: 'text-purple-400 bg-purple-500/20',
      orange: 'text-orange-400 bg-orange-500/20',
    }
    return colors[color] || 'text-accent-orange bg-accent-orange/20'
  }

  const formatNumber = (num: number) => {
    return num.toLocaleString()
  }

  return (
    <section className="py-24 px-6 lg:px-20 border-t border-border-subtle bg-background-dark">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <div className="max-w-xl">
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
              Résultats Clients
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Numbers don't lie. Our methodology consistently delivers high-velocity 
              growth for industry leaders.
            </p>
          </div>

          <div className="flex gap-12">
            <div>
              <p className="text-4xl lg:text-6xl font-black text-white">$142M</p>
              <p className="text-slate-500 text-sm uppercase font-bold mt-2">
                Revenue Managed
              </p>
            </div>
            <div>
              <p className="text-4xl lg:text-6xl font-black text-accent-orange">+312%</p>
              <p className="text-slate-500 text-sm uppercase font-bold mt-2">
                Avg ROAS Growth
              </p>
            </div>
          </div>
        </div>

        {/* Metrics Table Mockup */}
        <GlassPanel intensity="low" className="overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-4 p-6 border-b border-border-subtle text-[10px] uppercase font-bold text-slate-500 tracking-widest">
            <span>Campaign</span>
            <span className="text-center">Leads</span>
            <span className="text-center">Conv. Rate</span>
            <span className="text-right">ROI</span>
          </div>

          {/* Rows */}
          <div className="divide-y divide-border-subtle">
            {campaignResults.map((campaign) => (
              <div 
                key={campaign.id}
                className="grid grid-cols-4 p-6 items-center group hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    'w-8 h-8 rounded flex items-center justify-center',
                    getIconColorClass(campaign.iconColor)
                  )}>
                    <Icon name={campaign.icon} size="sm" />
                  </div>
                  <span className="text-sm font-bold text-white">{campaign.name}</span>
                </div>
                
                <span className="text-center text-sm text-slate-300">
                  {formatNumber(campaign.leads)}
                </span>
                
                <span className="text-center text-sm text-emerald-400 font-bold">
                  {campaign.conversionRate}%
                </span>
                
                <span className="text-right text-sm text-white font-bold">
                  {campaign.roi}x
                </span>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </section>
  )
}