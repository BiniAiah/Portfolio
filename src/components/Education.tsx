import { education } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Education() {
  return (
    <section
      id="education"
      className="section-yellow relative overflow-hidden border-y-2 border-[var(--line)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Education"
            icon="fa-solid fa-graduation-cap"
            title="An academic"
            accent="foundation."
            description="Formal training in information technology, complemented by hands-on project work."
          />
        </Reveal>

        <Reveal className="mt-12">
          <article className="card relative overflow-hidden rounded-3xl p-6 sm:p-8">
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-2 border-[var(--line)] bg-[var(--primary)] text-xl text-[var(--primary-contrast)] shadow-[2px_2px_0_var(--shadow)]">
                <i className="fa-solid fa-graduation-cap" aria-hidden="true" />
              </span>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs font-bold text-[var(--ink)]">
                    <i className="fa-regular fa-calendar" aria-hidden="true" />
                    {education.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--line)] bg-[var(--tint-green)] px-3 py-1 text-xs font-bold text-[var(--ink)]">
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    {education.expected}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-extrabold text-[var(--ink)] sm:text-2xl">
                  {education.degree}
                </h3>
                <p className="mt-1 text-sm font-bold text-[var(--primary)]">{education.school}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(education.mapQuery)}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--muted)] transition-colors hover:text-[var(--primary)]"
                >
                  <i className="fa-solid fa-location-dot text-[var(--primary)]" aria-hidden="true" />
                  {education.location}
                  <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" aria-hidden="true" />
                </a>

                <div className="mt-5">
                  <h4 className="text-xs font-bold uppercase tracking-wide text-[var(--muted)]">
                    Focus areas
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {education.focus.map((item) => (
                      <li
                        key={item}
                        className="rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-bold text-[var(--ink)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
