import { pricingPlans } from '@/data/pricing'
import { Container } from '@/components/ui/Container'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { Card } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { Icon } from '@/components/shared/Icon'
import { cn } from '@/utils/cn'

export function PricingSection() {
  return (
    <section className="py-24 relative">
      <Container>
        <SectionTitle
          title="Pack Entreprises"
          subtitle="Scalable solutions tailored for every stage of your digital journey."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan) => (
            <Card
              key={plan.id}
              variant={plan.isPopular ? 'popular' : 'default'}
              className={cn(
                'p-10 rounded-2xl flex flex-col h-full relative',
                plan.isPopular && 'transform scale-105'
              )}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <p className={cn(
                  'text-sm',
                  plan.isPopular ? 'text-blue-200' : 'text-slate-400'
                )}>
                  {plan.description}
                </p>
              </div>

              <div className="text-4xl font-bold mb-8">
                {typeof plan.price === 'number' ? `$${plan.price.toLocaleString()}` : plan.price}
                {plan.period && (
                  <span className={cn(
                    'text-sm font-normal',
                    plan.isPopular ? 'text-blue-300' : 'text-slate-500'
                  )}>
                    {' '}/{plan.period}
                  </span>
                )}
              </div>

              <ul className="flex flex-col gap-4 mb-10 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature.name} className="flex items-center gap-3 text-sm">
                    <Icon
                      name={feature.included ? 'check_circle' : 'cancel'}
                      className={cn(
                        feature.included ? 'text-accent' : 'text-slate-500'
                      )}
                      size="sm"
                    />
                    <span className={cn(!feature.included && 'text-slate-500')}>
                      {feature.name}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.buttonVariant}
                fullWidth
                size="lg"
              >
                {plan.buttonText}
              </Button>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}