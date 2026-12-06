import { ArrowUpRight, Newspaper } from 'lucide-react'
import { SectionHeading } from './flag-mark'
import { BLOG_URL } from './hero'

export function Blog() {
  return (
    <section id="blog" className="bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1.2fr_1fr] md:items-center md:px-8 md:py-28">
        <SectionHeading
          eyebrow="Nuestro blog"
          title="Orgullo Dominicano Digital"
          description="Noticias, cultura y todo lo que pasa en nuestra tierra y en la diáspora. Léelo, compártelo y siéntete orgulloso."
          invert
        />
        <a
          href={BLOG_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col gap-6 rounded-3xl bg-primary p-8 text-primary-foreground shadow-xl ring-1 ring-gold/40 transition-transform hover:-translate-y-1"
        >
          <span className="flex size-14 items-center justify-center rounded-2xl bg-gold text-gold-foreground">
            <Newspaper className="size-7" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-2">
            <p className="text-sm uppercase tracking-[0.2em] text-gold">Noticias y cultura</p>
            <p className="font-serif text-3xl font-semibold leading-tight">Lee lo último en el blog</p>
            <p className="break-all text-sm text-primary-foreground/70">orgullodominicanodigital.blogspot.com</p>
          </div>
          <span className="inline-flex items-center gap-2 font-semibold text-gold">
            Ir al blog
            <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  )
}
