'use client'

import Button from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Icon } from '@/components/shared/Icon'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { MetricCard } from '@/components/ui/MetricCard'
import { heroMetrics, portfolioPerformance } from '@/data/marketing/metrics'

export function MarketingHero() {
  return (
    <section className="relative pt-20 pb-32 px-6 lg:px-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent -z-10" />
      
      <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div className="flex flex-col gap-8">
          <Badge withPing variant="accent">
            Next-Gen Digital Transformation
          </Badge>

          <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] text-white tracking-tight">
            Scale at the Speed of{' '}
            <span className="text-accent-orange">Intelligence.</span>
          </h1>

          <p className="text-lg text-slate-400 max-w-lg leading-relaxed">
            We merge high-impact marketing with proprietary AI lead scoring to revolutionize your 
            digital presence. Data-backed strategies for modern scale.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button 
              size="lg" 
              variant="primary" 
              className="bg-accent-orange hover:brightness-110 flex items-center gap-3"
            >
              Start Scaling Now
              <Icon name="bolt" size="sm" />
            </Button>
            <Button size="lg" variant="secondary">
              View Case Studies
            </Button>
          </div>
        </div>

        {/* Hero Visual - Performance Metric */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-accent-orange to-primary rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000" />
          
          <GlassPanel intensity="high" className="p-8 relative overflow-hidden">
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-slate-400 text-sm uppercase tracking-widest mb-1">
                  Portfolio Performance
                </p>
                <h3 className="text-3xl font-bold text-white">
                  +{portfolioPerformance.percentage}%{' '}
                  <span className="text-sm font-medium text-emerald-400 tracking-normal inline-flex items-center">
                    <Icon name="trending_up" size="sm" />
                    vs last year
                  </span>
                </h3>
              </div>
              <div className="bg-accent-orange/20 p-2 rounded-lg text-accent-orange">
                <Icon name="monitoring" size="lg" />
              </div>
            </div>

            {/* Abstract Chart Visual */}
            <div className="h-48 w-full flex items-end gap-2 relative">
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
              <div className="flex-1 bg-primary/40 rounded-t-sm h-[30%]" />
              <div className="flex-1 bg-primary/40 rounded-t-sm h-[45%]" />
              <div className="flex-1 bg-primary/40 rounded-t-sm h-[35%]" />
              <div className="flex-1 bg-accent-orange/60 rounded-t-sm h-[65%] shadow-[0_0_15px_rgba(255,140,0,0.4)]" />
              <div className="flex-1 bg-primary/40 rounded-t-sm h-[55%]" />
              <div className="flex-1 bg-primary/40 rounded-t-sm h-[85%]" />
              <div className="flex-1 bg-accent-orange shadow-[0_0_20px_rgba(255,140,0,0.6)] rounded-t-sm h-full" />
            </div>

            <div className="mt-6 pt-6 border-t border-border-subtle flex justify-between">
              <MetricCard 
                label="AI Confidence" 
                value={`${heroMetrics.confidence}%`} 
              />
              <MetricCard 
                label="Lead Score Avg" 
                value={heroMetrics.leadScore}
                color="white"
              />
              <MetricCard 
                label="ROAS" 
                value={`${heroMetrics.roas}x`}
                color="accent"
              />
            </div>
          </GlassPanel>
        </div>
      </div>
    </section>
  )
}