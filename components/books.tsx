import Image from 'next/image'
import { SectionHeading } from './flag-mark'

const stores = ['Amazon', 'Lulu', 'Barnes & Noble', 'Gumroad']

export function Books() {
  return (
    <section id="libros" className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:items-center md:px-8 md:py-28">
      <div className="relative order-last md:order-first">
        <div className="overflow-hidden rounded-3xl border-4 border-gold shadow-xl">
          <Image
            src="/images/libros.png"
            alt="Ilustración de una niña y una cebra leyendo un cuento bajo la luna"
            width={800}
            height={800}
            className="aspect-square w-full object-cover"
          />
        </div>
        <span className="absolute -bottom-4 left-6 rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground shadow-lg">
          Español · English
        </span>
      </div>

      <div className="flex flex-col gap-8">
        <SectionHeading
          eyebrow="Libros para niños"
          title="Luna y Zulú"
          description="Una serie de libros bilingües para niños, llenos de aventuras, valores y cultura. Perfectos para aprender español e inglés en familia."
        />
        <div className="flex flex-col gap-4">
          <p className="font-medium text-primary">Disponibles en:</p>
          <ul className="flex flex-wrap gap-3">
            {stores.map((store) => (
              <li
                key={store}
                className="rounded-full border-2 border-primary px-5 py-2 text-sm font-semibold text-primary"
              >
                {store}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
