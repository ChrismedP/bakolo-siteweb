import { MarketingHero } from '@/components/sections/marketing/MarketingHero'
import { ServicePillars } from '@/components/sections/marketing/ServicePillars'
import { PremiumAIOption } from '@/components/sections/marketing/PremiumAIOption'
import { ResultsSection } from '@/components/sections/marketing/ResultsSection'
import { MarketingFooter } from '@/components/sections/marketing/MarketingFooter'
import { BottomStickyCTA } from '@/components/sections/marketing/BottomStickyCTA'

export const metadata = {
  title: 'Marketing Digital & AI Growth Hub | Future-Proof Agency',
  description: 'We merge high-impact marketing with proprietary AI lead scoring to revolutionize your digital presence. Data-backed strategies for modern scale.',
}

export default function MarketingPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <main className="flex-1 flex flex-col">
        <MarketingHero />
        <ServicePillars />
        <PremiumAIOption />
        <ResultsSection />
        <MarketingFooter />
      </main>
      <BottomStickyCTA />
    </div>
  )
}