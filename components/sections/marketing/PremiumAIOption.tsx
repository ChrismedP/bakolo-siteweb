'use client'

import Button from '@/components/ui/Button'
import { Icon } from '@/components/shared/Icon'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { Badge } from '@/components/ui/Badge'

export function PremiumAIOption() {
  return (
    <section className="py-24 px-6 lg:px-20 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        <div className="bg-gradient-to-br from-primary to-background-dark border border-accent-orange/30 rounded-3xl p-8 lg:p-16 relative group">
          {/* Background blur */}
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-accent-orange/10 blur-[100px] rounded-full" />
          
          <div className="flex flex-col lg:flex-row gap-16 items-center relative z-10">
            {/* Left content */}
            <div className="flex-1">
              <Badge variant="accent" className="mb-8">
                <Icon name="hotel_class" size="sm" className="text-accent-orange mr-2" />
                L'Option Premium AI
              </Badge>

              <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
                Predictive Marketing <br />& Lead Scoring
              </h2>

              <p className="text-slate-300 text-lg mb-10 leading-relaxed">
                Stop wasting budget on window shoppers. Our AI analyzes 50+ data points 
                to identify the 3% of your audience ready to purchase{' '}
                <span className="text-accent-orange italic underline decoration-2">
                  right now.
                </span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="mt-1 p-2 bg-primary rounded border border-blue-500/30">
                    <Icon name="psychology" className="text-white text-xl" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Intent Detection</h4>
                    <p className="text-sm text-slate-400">
                      Analyze micro-behaviours to predict purchase intent.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 p-2 bg-primary rounded border border-blue-500/30">
                    <Icon name="query_stats" className="text-white text-xl" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Automated Lead Scoring</h4>
                    <p className="text-sm text-slate-400">
                      Prioritize your sales team's energy for hot prospects.
                    </p>
                  </div>
                </div>
              </div>

              <Button 
                size="lg" 
                variant="primary" 
                className="bg-white text-primary hover:bg-white/90 hover:scale-105 flex items-center gap-3"
              >
                Upgrade to Premium AI
                <Icon name="rocket" size="sm" />
              </Button>
            </div>

            {/* Right content - AI Score Card */}
            <div className="flex-1 w-full max-w-md">
              <GlassPanel intensity="high" className="p-6 relative">
                <div className="absolute -top-4 -left-4 bg-accent-orange text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg">
                  REAL-TIME ANALYSIS
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-xs">
                        JS
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Contact</p>
                        <p className="text-sm text-white font-bold">John Smith</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-500">Score</p>
                      <p className="text-lg text-emerald-400 font-bold">98/100</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] text-slate-500 uppercase font-bold">
                      <span>Engagement</span>
                      <span className="text-white">High</span>
                    </div>
                    <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-accent-orange h-full w-[92%]" />
                    </div>
                  </div>

                  <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                    <p className="text-[10px] text-accent-orange font-bold mb-2 flex items-center gap-1 uppercase">
                    <Icon name="auto_awesome"  />
                      {/* <Icon name="auto_awesome" size="xs" /> */}
                      AI Insights
                    </p>
                    <p className="text-xs text-slate-300 leading-tight">
                      Probability of conversion within 48h is 87% based on pricing page interaction duration.
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <div className="flex-1 h-12 bg-emerald-500/20 rounded border border-emerald-500/40 flex items-center justify-center text-[10px] text-emerald-400 font-bold uppercase">
                      Ready to Close
                    </div>
                    <div className="flex-1 h-12 bg-white/5 rounded border border-white/10 flex items-center justify-center text-[10px] text-white font-bold uppercase">
                      Assign Sales
                    </div>
                  </div>
                </div>
              </GlassPanel>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}