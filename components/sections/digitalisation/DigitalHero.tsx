'use client'

import Button from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Icon } from '@/components/shared/Icon'

export function DigitalHero() {
  return (
    <section className="mb-20">
      <div className="relative overflow-hidden rounded-3xl bg-primary aspect-[21/9] flex items-center px-12 border border-white/5">
        <div 
          className="absolute inset-0 opacity-30"
          style={{ 
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)',
            backgroundSize: '24px 24px'
          }}
        />
        
        <div className="relative z-10 max-w-2xl">
          <Badge variant="accent" className="mb-4">
            Transformation Digital 2024
          </Badge>
          
          <h2 className="text-4xl lg:text-6xl font-black leading-tight mb-6">
            Propulsez vos compétences à l'ère de l'IA.
          </h2>
          
          <p className="text-lg text-gray-300 mb-8 leading-relaxed">
            Des cursus intensifs conçus par des experts pour maîtriser les outils de demain : 
            IA Générative, Développement moderne et Stratégie Digitale.
          </p>
          
          <div className="flex gap-4">
            <Button size="lg" className="flex items-center gap-2">
              Voir le catalogue
              <Icon name="arrow_forward" size="sm" />
            </Button>
            <Button size="lg" variant="secondary">
              Programmes Certifiants
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}