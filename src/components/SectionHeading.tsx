interface SectionHeadingProps {
  eyebrow: string
  title: string
  accent?: string
  description?: string
  icon?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  icon = 'fa-solid fa-star',
  align = 'left',
}: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <span className="pill pill-accent">
        <i className={icon} aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
        {title}
        {accent ? <span className="text-[var(--primary)]"> {accent}</span> : null}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">{description}</p>
      ) : null}
    </div>
  )
}
