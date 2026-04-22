import { pillars } from '@/data/pillars'
import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/shared/Icon'
import { Container } from '@/components/ui/Container'
import { SectionTitle } from '@/components/ui/SectionTitle'

export function PillarsSection() {
  return (
    <section className="py-24 bg-background-dark">
      <Container>
        <SectionTitle title="Our 4 Pillars of Excellence" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => (
            <Card
              key={pillar.id}
              variant="glow"
              className="p-8 cursor-pointer group"
            >
              <div className="size-14 rounded-lg bg-primary/40 flex items-center justify-center mb-6 text-accent group-hover:scale-110 transition-transform">
                <Icon name={pillar.icon} size="xl" />
              </div>
              <h3 className="text-xl font-bold mb-3">{pillar.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {pillar.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}