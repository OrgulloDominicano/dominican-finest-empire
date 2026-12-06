import { Clock, Crown, Phone, Search, Smile, Sparkles, Sun } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { SectionHeading } from './flag-mark'

type Serie = {
  title: string
  category: 'Comedia' | 'Casos reales' | 'Fe' | 'Tributos'
  description: string
  schedule?: string
  icon: LucideIcon
}

const series: Serie[] = [
  {
    title: 'Doña Chicha',
    category: 'Comedia',
    description: 'La doña más ocurrida del barrio, con sus cuentos, consejos y chismes que te sacan una carcajada.',
    icon: Smile,
  },
  {
    title: 'Doña Juana — Las Llamadas',
    category: 'Comedia',
    description: 'Doña Juana agarra el teléfono y nadie se salva. Llamadas tan locas como nuestras familias.',
    icon: Phone,
  },
  {
    title: 'Expediente 809',
    category: 'Casos reales',
    description: 'Historias reales que marcaron a la República Dominicana, contadas con respeto y detalle.',
    icon: Search,
  },
  {
    title: 'La Oración de Hoy',
    category: 'Fe',
    description: 'Una oración para empezar la mañana con fe, esperanza y gratitud.',
    schedule: 'Todos los días · 8 AM',
    icon: Sun,
  },
  {
    title: 'Reflexión del Día',
    category: 'Fe',
    description: 'Una pausa al mediodía para alimentar el alma con palabras que sanan.',
    schedule: 'Todos los días · 1 PM',
    icon: Sparkles,
  },
  {
    title: 'Homenajes',
    category: 'Tributos',
    description: 'Tributos a las leyendas dominicanas que llevaron nuestra bandera en alto.',
    icon: Crown,
  },
]

const categoryStyles: Record<Serie['category'], string> = {
  Comedia: 'bg-secondary text-secondary-foreground',
  'Casos reales': 'bg-primary text-primary-foreground',
  Fe: 'bg-gold text-gold-foreground',
  Tributos: 'bg-primary text-primary-foreground',
}

export function Series() {
  return (
    <section id="series" className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 md:px-8 md:py-28">
      <SectionHeading
        eyebrow="Nuestras series"
        title="Para reír, creer y recordar quiénes somos"
        description="Contenido hecho con sabor dominicano: comedia, casos reales, fe diaria y homenajes a nuestra gente."
      />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {series.map((serie) => {
          const Icon = serie.icon
          return (
            <li
              key={serie.title}
              className="group flex flex-col gap-5 rounded-2xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-gold hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex size-12 items-center justify-center rounded-xl bg-muted text-primary transition-colors group-hover:bg-gold">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${categoryStyles[serie.category]}`}>
                  {serie.category}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-serif text-2xl font-semibold text-primary text-balance">{serie.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{serie.description}</p>
              </div>
              {serie.schedule && (
                <p className="mt-auto flex items-center gap-2 border-t pt-4 text-sm font-semibold text-secondary">
                  <Clock className="size-4" aria-hidden="true" />
                  {serie.schedule}
                </p>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
