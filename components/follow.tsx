import { ArrowUpRight, Newspaper } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp, FaYoutube } from 'react-icons/fa'
import type { ComponentType } from 'react'
import { SectionHeading } from './flag-mark'
import { BLOG_URL } from './hero'

type Link = {
  label: string
  detail: string
  href: string
  icon: ComponentType<{ className?: string }>
}

const links: Link[] = [
  { label: 'Blog', detail: 'Orgullo Dominicano Digital', href: BLOG_URL, icon: Newspaper },
  { label: 'Facebook', detail: 'Dominican Finest Empire', href: 'https://www.facebook.com/DominicanFinestEmpire', icon: FaFacebookF },
  { label: 'Instagram', detail: '@dominicanfinestempire1', href: 'https://www.instagram.com/dominicanfinestempire1', icon: FaInstagram },
  { label: 'TikTok', detail: '@dominicanfinestempire', href: 'https://www.tiktok.com/@dominicanfinestempire', icon: FaTiktok },
  { label: 'YouTube', detail: '@OrgulloDominicanoOficial', href: 'https://www.youtube.com/@OrgulloDominicanoOficial', icon: FaYoutube },
  { label: 'WhatsApp · Noticias', detail: 'Canal de noticias', href: 'https://whatsapp.com/channel/0029Vb9cwFjJf05i3jFwi003', icon: FaWhatsapp },
  { label: 'WhatsApp · Frases que Sanan', detail: 'Canal de fe', href: 'https://whatsapp.com/channel/0029VbClgKKCnA7qEYUKuo3H', icon: FaWhatsapp },
]

export function Follow() {
  return (
    <section id="siguenos" className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 md:px-8 md:py-28">
        <SectionHeading
          eyebrow="Síguenos"
          title="Únete a la familia dominicana digital"
          description="Encuéntranos en tu red favorita y no te pierdas ni una risa, ni una oración."
          invert
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => {
            const Icon = link.icon
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-5 transition-colors hover:border-gold hover:bg-gold hover:text-gold-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary-foreground text-primary">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-lg font-semibold">{link.label}</span>
                    <span className="truncate text-sm opacity-75">{link.detail}</span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 opacity-60 group-hover:opacity-100" aria-hidden="true" />
                  <span className="sr-only">(se abre en una nueva pestaña)</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
