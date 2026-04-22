'use client'

import { useState } from 'react'
import { Icon } from '@/components/shared/Icon'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Button from '@/components/ui/Button'

export function CustomTrainingCTA() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section className="mb-12">
      <div className="bg-gradient-to-br from-[#0d2c54] to-[#1a4b8c] rounded-[2.5rem] p-12 lg:p-20 relative overflow-hidden border border-white/10">
        {/* Abstract pattern */}
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
          <svg className="w-full h-full text-white" viewBox="0 0 100 100">
            <circle cx="50" cy="50" fill="none" r="40" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="50" cy="50" fill="none" r="20" stroke="currentColor" strokeWidth="0.5" />
            <path d="M50 10 L50 90 M10 50 L90 50" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <h3 className="text-4xl font-black mb-6 leading-tight">
              Besoin d'un programme sur-mesure pour votre entreprise ?
            </h3>
            <p className="text-xl text-blue-100/80 mb-8">
              Nous concevons des parcours de formation personnalisés adaptés aux enjeux technologiques de vos équipes.
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-full bg-accent flex items-center justify-center shrink-0">
                  <Icon name="groups" className="text-white" />
                </div>
                <div>
                  <p className="font-bold">Groupes privés</p>
                  <p className="text-sm text-blue-200/60">Formation sur vos propres environnements de travail.</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="size-10 rounded-full bg-accent flex items-center justify-center shrink-0">
                  <Icon name="assignment_turned_in" className="text-white" />
                </div>
                <div>
                  <p className="font-bold">Contenu Adapté</p>
                  <p className="text-sm text-blue-200/60">Modules créés spécifiquement pour vos cas d'usages.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Nom"
                  name="name"
                  placeholder="Jean Dupont"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Entreprise"
                  name="company"
                  placeholder="Tech Global Inc."
                  value={formData.company}
                  onChange={handleChange}
                  required
                />
              </div>

              <Input
                label="Email Professionnel"
                name="email"
                type="email"
                placeholder="jean@entreprise.com"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <Textarea
                label="Message / Besoins"
                name="message"
                placeholder="Décrivez brièvement vos besoins de formation..."
                value={formData.message}
                onChange={handleChange}
                rows={4}
                required
              />

              <Button type="submit" variant="primary" size="lg" fullWidth>
                Demander un Devis Personnalisé
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}