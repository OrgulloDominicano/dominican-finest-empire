import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { FlagMark } from './flag-mark'

export const BLOG_URL = 'https://orgullodominicanodigital.blogspot.com'

export function Hero() {
  return (
    <header className="relative isolate overflow-hidden bg-primary text-primary-foreground">
      <Image
        src="/images/hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-primary/80" />

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <a href="#inicio" className="flex items-center gap-2 font-serif text-lg font-semibold">
          <FlagMark />
          <span>DFE</span>
        </a>
        <ul className="hidden items-center gap-6 text-sm text-primary-foreground/85 md:flex">
          <li><a className="hover:text-gold" href="#series">Series</a></li>
          <li><a className="hover:text-gold" href="#blog">Blog</a></li>
          <li><a className="hover:text-gold" href="#libros">Libros</a></li>
          <li><a className="hover:text-gold" href="#siguenos">Síguenos</a></li>
        </ul>
      </nav>

      <div
        id="inicio"
        className="mx-auto flex min-h-[85svh] max-w-6xl flex-col justify-center gap-8 px-5 pb-24 pt-10 md:px-8"
      >
        <p className="rise flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-gold">
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          Medio digital dominicano y latino
        </p>
        <h1 className="rise font-serif text-5xl font-semibold leading-[1.02] text-balance [animation-delay:120ms] sm:text-6xl md:text-8xl">
          Dominican <span className="italic text-gold">Finest</span> Empire
        </h1>
        <p className="rise max-w-xl text-xl leading-relaxed text-pretty text-primary-foreground/90 [animation-delay:240ms] md:text-2xl">
          Humor, fe y cultura dominicana para el mundo
        </p>
        <div className="rise flex flex-wrap items-center gap-4 [animation-delay:360ms]">
          <a
            href={BLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 text-base font-semibold text-gold-foreground shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            Visita nuestro blog
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </a>
          <a
            href="#series"
            className="inline-flex items-center rounded-full border border-primary-foreground/40 px-7 py-4 text-base font-medium transition-colors hover:border-gold hover:text-gold"
          >
            Ver nuestras series
          </a>
        </div>
      </div>

      <div className="flex h-3" aria-hidden="true">
        <span className="flex-1 bg-secondary" />
        <span className="w-3 bg-primary-foreground" />
        <span className="flex-1 bg-primary" />
      </div>
    </header>
  )
}
