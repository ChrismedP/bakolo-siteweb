import { HeroSection } from '@/components/sections/HeroSection'
import { PillarsSection } from '@/components/sections/PillarsSection'
import { PricingSection } from '@/components/sections/PricingSection'
import { PartnersSection } from '@/components/sections/PartnersSection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <PillarsSection />
      <PricingSection />
      <PartnersSection />
    </>
  )
}