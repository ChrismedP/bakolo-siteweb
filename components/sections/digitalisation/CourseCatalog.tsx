'use client'

import { useState, useMemo } from 'react'
import { courses } from '@/data/digitalisation/courses'
import { categories } from '@/data/digitalisation/categories'
import { GlassCard } from '@/components/ui/GlassCard'
import { Icon } from '@/components/shared/Icon'
import Button from '@/components/ui/Button'
import { cn } from '@/utils/cn'
import { useDebounce } from '@/hooks/useDebounce' // Assurez-vous d'importer le hook

export function CourseCatalog() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  
  // Utilisation du hook useDebounce
  const debouncedSearch = useDebounce(searchQuery, 300)

  // Filtrage des cours - utilisation de useMemo pour optimiser les performances
  const filteredCourses = useMemo(() => {
    return courses
      .filter(course => activeCategory === 'all' || course.category === activeCategory)
      .filter(course => 
        course.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        course.description.toLowerCase().includes(debouncedSearch.toLowerCase())
      )
  }, [activeCategory, debouncedSearch])

  const getIconColorClass = (color: string) => {
    const colors: Record<string, string> = {
      accent: 'text-accent bg-accent/10',
      blue: 'text-blue-400 bg-blue-500/10',
      green: 'text-green-400 bg-green-500/10',
      orange: 'text-orange-400 bg-orange-500/10',
      purple: 'text-purple-400 bg-purple-500/10',
      red: 'text-red-400 bg-red-500/10',
    }
    return colors[color] || 'text-accent bg-accent/10'
  }

  const getLevelBadgeColor = (level: string) => {
    const colors: Record<string, string> = {
      'Débutant': 'bg-green-500/10 text-green-400',
      'Intermédiaire': 'bg-yellow-500/10 text-yellow-400',
      'Expert': 'bg-red-500/10 text-red-400',
    }
    return colors[level] || 'bg-gray-500/10 text-gray-400'
  }

  return (
    <section className="mb-24">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div>
          <h3 className="text-3xl font-bold mb-2">Catalogue des Formations</h3>
          <p className="text-gray-400">Explorez nos modules de formation spécialisés par domaine.</p>
        </div>
        
        {/* Barre de recherche - corrigée et déplacée */}
        <div className="relative w-full md:w-auto">
          <input
            type="text"
            placeholder="Rechercher une formation..."
            className="w-full md:w-64 bg-white/5 border border-white/10 rounded-lg px-4 py-2 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Icon 
            name="search" 
            size="sm" 
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" 
          />
        </div>
      </div>

      {/* Filtres par catégorie - déplacé hors du premier flex */}
      <div className="flex gap-3 flex-wrap mb-8">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={cn(
              'px-5 py-2 rounded-full text-sm font-medium transition-all',
              activeCategory === category.id
                ? 'bg-accent text-white'
                : 'bg-white/5 border border-white/10 hover:bg-white/10'
            )}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Message si aucun résultat */}
      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <Icon name="search_off" size="xl" className="text-gray-500 mb-4" />
          <p className="text-gray-400">Aucune formation trouvée</p>
          <button 
            onClick={() => {
              setSearchQuery('')
              setActiveCategory('all')
            }}
            className="mt-4 text-accent hover:underline"
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}

      {/* Grille des formations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCourses.map((course) => (
          <GlassCard key={course.id} className="p-6 flex flex-col h-full group">
            <div className="flex justify-between items-start mb-6">
              <div className={cn('p-3 rounded-xl', getIconColorClass(course.iconColor))}>
                <Icon name={course.icon} size="xl" />
              </div>
              <span className={cn(
                'text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded',
                getLevelBadgeColor(course.level)
              )}>
                {course.duration} Heures • {course.level}
              </span>
            </div>

            <h4 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">
              {course.title}
            </h4>
            
            <p className="text-gray-400 text-sm mb-6 flex-grow">
              {course.description}
            </p>

            <div className="space-y-3 mb-6">
              {course.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-xs text-gray-300">
                  <Icon 
                    name="check_circle" 
                    size="sm" 
                    className={cn('text-sm', getIconColorClass(course.iconColor).split(' ')[0])}
                  />
                  {feature}
                </div>
              ))}
            </div>

            <Button variant="outline" fullWidth>
              Détails du programme
            </Button>
          </GlassCard>
        ))}
      </div>
    </section>
  )
}