'use client'

import { calendarEvents } from '@/data/digitalisation/calendar'
import { Icon } from '@/components/shared/Icon'
import Button from '@/components/ui/Button'
import Link from 'next/link'
import { cn } from '@/utils/cn'

export function TrainingCalendar() {
  return (
    <section className="mb-24">
      <div className="flex items-center justify-between mb-10">
        <h3 className="text-3xl font-bold">Prochaines Sessions</h3>
        <Link 
          href="#" 
          className="text-accent text-sm font-bold flex items-center gap-1 hover:underline"
        >
          Voir tout le calendrier
          <Icon name="open_in_new" size="sm" />
        </Link>
      </div>

      <div className="space-y-4">
        {calendarEvents.map((event) => (
          <div
            key={event.id}
            className="flex flex-col md:flex-row items-center gap-6 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
          >
            <div className="w-20 h-20 rounded-xl bg-primary flex flex-col items-center justify-center border border-white/10 shrink-0">
              <span className="text-xs uppercase text-accent font-bold">{event.month}</span>
              <span className="text-2xl font-black">{event.day}</span>
            </div>

            <div className="flex-grow text-center md:text-left">
              <h5 className="font-bold text-lg mb-1">{event.title}</h5>
              <p className="text-gray-400 text-sm">
                {event.location}
                {event.availableSeats && (
                  <span className="ml-2 text-accent"> - {event.availableSeats} places restantes</span>
                )}
                {event.isFull && (
                  <span className="ml-2 text-red-400"> - Groupe complet</span>
                )}
              </p>
            </div>

            <div className="flex items-center gap-8 shrink-0">
              <div className="hidden lg:block text-right">
                <span className="block text-xs text-gray-500 uppercase font-bold tracking-tighter">
                  Durée
                </span>
                <span className="text-sm">{event.duration}</span>
              </div>

              <Button
                variant={event.isFull ? 'outline' : 'primary'}
                className={cn(
                  event.isFull && 'bg-white/5 text-gray-400 cursor-not-allowed hover:bg-white/5'
                )}
                disabled={event.isFull}
              >
                {event.isFull ? "Liste d'attente" : "S'inscrire"}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}