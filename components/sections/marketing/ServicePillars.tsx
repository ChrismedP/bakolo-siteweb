'use client'

import { marketingServices, servicePhases } from '@/data/marketing/services'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { Icon } from '@/components/shared/Icon'
import { cn } from '@/utils/cn'

export function ServicePillars() {
  const getIconColorClass = (color: string) => {
    const colors: Record<string, string> = {
      blue: 'text-blue-400 bg-blue-500/10',
      purple: 'text-purple-400 bg-purple-500/10',
      emerald: 'text-emerald-400 bg-emerald-500/10',
      orange: 'text-orange-400 bg-orange-500/10',
    }
    return colors[color] || 'text-accent-orange bg-accent-orange/10'
  }

  return (
    <section className="py-24 bg-primary/10 px-6 lg:px-20 border-y border-border-subtle">
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">
            Nos Piliers de Croissance
          </h2>
          <p className="text-slate-400">
            Integrated ecosystems designed for exponential performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email Marketing Pro (2 columns) */}
          <div className="md:col-span-2">
            <GlassPanel 
              hover 
              className="group relative overflow-hidden p-8 flex flex-col md:flex-row gap-8"
            >
              <div className="flex-1">
                <div className={cn(
                  'size-12 rounded-xl flex items-center justify-center mb-6',
                  getIconColorClass(marketingServices[0].iconColor)
                )}>
                  <Icon name={marketingServices[0].icon} size="xl" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  {marketingServices[0].title}
                </h3>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  {marketingServices[0].description}
                </p>
                <ul className="space-y-3 text-sm text-slate-300">
                  {marketingServices[0].features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <Icon name="check_circle" size="sm" className="text-accent-orange" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual workflow */}
              <div className="flex-1 bg-background-dark/50 rounded-xl p-4 border border-border-subtle relative min-h-[200px]">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-primary rounded border border-blue-500/20 text-[10px] text-white uppercase font-bold">
                      New User
                    </div>
                    <div className="h-[1px] flex-1 bg-gradient-to-r from-blue-500/50 to-transparent" />
                  </div>
                  
                  <div className="ml-8 p-3 bg-accent-orange/10 border border-accent-orange/30 rounded-lg">
                    <p className="text-[10px] text-accent-orange font-bold uppercase mb-1">Condition</p>
                    <p className="text-xs text-white">Opened Email #1?</p>
                  </div>

                  <div className="ml-16 flex items-center gap-4">
                    <div className="node-line w-8" />
                    <div className="p-2 bg-emerald-500/20 border border-emerald-500/40 rounded text-[10px] text-white">
                      Yes: Send Bonus
                    </div>
                  </div>

                  <div className="ml-16 flex items-center gap-4">
                    <div className="node-line w-8 opacity-50" />
                    <div className="p-2 bg-slate-700/50 border border-white/10 rounded text-[10px] text-slate-400">
                      No: Wait 24h
                    </div>
                  </div>
                </div>
              </div>
            </GlassPanel>
          </div>

          {/* Social Velocity (1 column) */}
          <div>
            <GlassPanel hover className="p-8 flex flex-col h-full">
              <div className={cn(
                'size-12 rounded-xl flex items-center justify-center mb-6',
                getIconColorClass(marketingServices[1].iconColor)
              )}>
                <Icon name={marketingServices[1].icon} size="xl" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                {marketingServices[1].title}
              </h3>
              <p className="text-slate-400 mb-8 leading-relaxed">
                {marketingServices[1].description}
              </p>
              
              <div className="mt-auto grid grid-cols-2 gap-3">
                <div className="aspect-square bg-slate-800 rounded-lg overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon name="favorite" className="text-white text-xl" />
                  </div>
                </div>
                <div className="aspect-square bg-slate-800 rounded-lg overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon name="insights" className="text-white text-xl" />
                  </div>
                </div>
              </div>
            </GlassPanel>
          </div>

          {/* Global Digital Strategy (Full width) */}
          <div className="md:col-span-3">
            <GlassPanel className="p-8 lg:p-12 relative overflow-hidden">
              <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-primary/30 to-transparent -z-0" />
              
              <div className="relative z-10 max-w-2xl">
                <div className={cn(
                  'size-12 rounded-xl flex items-center justify-center mb-6',
                  getIconColorClass(marketingServices[2].iconColor)
                )}>
                  <Icon name={marketingServices[2].icon} size="xl" />
                </div>
                
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                  {marketingServices[2].title}
                </h3>
                
                <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                  {marketingServices[2].description}
                </p>

                <div className="flex flex-wrap gap-10">
                  {servicePhases.map((phase, index) => (
                    <>
                      <div key={phase.phase}>
                        <p className="text-accent-orange text-xl font-bold">{phase.phase}</p>
                        <p className="text-white text-sm">{phase.title}</p>
                      </div>
                      {index < servicePhases.length - 1 && (
                        <div className="w-12 h-px bg-slate-700 mt-3 hidden md:block" />
                      )}
                    </>
                  ))}
                </div>
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>
    </section>
  )
}