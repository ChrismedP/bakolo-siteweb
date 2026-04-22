import { DigitalHero } from '@/components/sections/digitalisation/DigitalHero'
import { CourseCatalog } from '@/components/sections/digitalisation/CourseCatalog'
import { TrainingCalendar } from '@/components/sections/digitalisation/TrainingCalendar'
import { CustomTrainingCTA } from '@/components/sections/digitalisation/CustomTrainingCTA'

export const metadata = {
  title: 'Formation Pro - Catalogue Tech Training | Future-Proof Agency',
  description: 'Des cursus intensifs conçus par des experts pour maîtriser les outils de demain : IA Générative, Développement moderne et Stratégie Digitale.',
}

export default function DigitalisationPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-20 py-12">
      <DigitalHero />
      <CourseCatalog />
      <TrainingCalendar />
      <CustomTrainingCTA />
    </div>
  )
}