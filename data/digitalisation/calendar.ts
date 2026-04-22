import { CalendarEvent } from '@/types'

export const calendarEvents: CalendarEvent[] = [
  {
    id: 'cloud-aws-oct12',
    title: 'Architecture Cloud AWS & Azure',
    date: new Date(2024, 9, 12), // Oct 12
    month: 'Oct',
    day: 12,
    location: 'Paris - Présentiel',
    availableSeats: 5,
    isFull: false,
    duration: '5 jours',
    type: 'presentiel'
  },
  {
    id: 'ai-rh-oct18',
    title: 'IA Générative pour les RH',
    date: new Date(2024, 9, 18), // Oct 18
    month: 'Oct',
    day: 18,
    location: 'En ligne (Visioconférence)',
    isFull: true,
    duration: '2 jours',
    type: 'en ligne'
  },
  {
    id: 'cybersecurity-nov4',
    title: 'Cyber-sécurité pour Managers',
    date: new Date(2024, 10, 4), // Nov 4
    month: 'Nov',
    day: 4,
    location: 'Lyon / Remote',
    availableSeats: 12,
    isFull: false,
    duration: '3 jours',
    type: 'hybride'
  }
]