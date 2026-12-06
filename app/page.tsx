import { Blog } from '@/components/blog'
import { Books } from '@/components/books'
import { FlagMark } from '@/components/flag-mark'
import { Follow } from '@/components/follow'
import { Hero } from '@/components/hero'
import { Series } from '@/components/series'

export default function Page() {
  return (
    <>
      <Hero />
      <main>
        <Series />
        <Blog />
        <Books />
        <Follow />
      </main>
      <footer className="border-t-4 border-gold bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-5 py-8 text-sm md:px-8">
          <FlagMark className="size-5" />
          <p>© Dominican Finest Empire</p>
        </div>
      </footer>
    </>
  )
}
