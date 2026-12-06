import { cn } from '@/lib/utils'

export function FlagMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid size-6 shrink-0 grid-cols-2 grid-rows-2 gap-0.5 overflow-hidden rounded-sm bg-primary-foreground p-0.5',
        className,
      )}
    >
      <span className="rounded-tl-[2px] bg-primary" />
      <span className="rounded-tr-[2px] bg-secondary" />
      <span className="rounded-bl-[2px] bg-secondary" />
      <span className="rounded-br-[2px] bg-primary" />
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  invert = false,
}: {
  eyebrow: string
  title: string
  description?: string
  invert?: boolean
}) {
  return (
    <div className="flex max-w-2xl flex-col gap-4">
      <p className="flex items-center gap-3 text-sm font-medium uppercase tracking-[0.2em] text-gold">
        <FlagMark className="size-5" />
        {eyebrow}
      </p>
      <h2
        className={cn(
          'font-serif text-4xl font-semibold leading-tight text-balance md:text-5xl',
          invert ? 'text-primary-foreground' : 'text-primary',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'text-lg leading-relaxed text-pretty',
            invert ? 'text-primary-foreground/80' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
