import { partners } from '@/data/partners'
import { Container } from '@/components/ui/Container'

export function PartnersSection() {
  return (
    <section className="py-16 border-t border-white/5">
      <Container>
        <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-slate-500 mb-10">
          Trusted by Global Innovators
        </p>

        <div className="flex flex-wrap justify-center items-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="h-8 w-32 bg-contain bg-no-repeat bg-center"
              style={{ backgroundImage: `url(${partner.logo})` }}
              aria-label={partner.name}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}