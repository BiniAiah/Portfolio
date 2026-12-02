import { achievements, certifications, education } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Achievements & certifications"
            icon="fa-solid fa-trophy"
            title="Recognized for"
            accent="building what matters."
            description="Competitions and credentials that pushed me to keep learning and shipping."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="space-y-6">
            {achievements.map((achievement) => (
              <Reveal key={achievement.title}>
                <article className="relative overflow-hidden rounded-3xl border-2 border-[var(--line)] bg-[var(--primary)] p-7 text-[var(--primary-contrast)] shadow-[6px_6px_0_var(--shadow)] sm:p-8">
                  <div className="relative">
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--line)] bg-[var(--accent)] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[var(--accent-ink)]">
                        <i className="fa-solid fa-star" aria-hidden="true" />
                        Highlight
                      </span>
                      <span className="font-display text-sm font-bold text-[var(--primary-contrast)] opacity-80">
                        {achievement.year}
                      </span>
                    </div>

                    <span className="mt-6 grid h-14 w-14 place-items-center rounded-2xl border-2 border-[var(--line)] bg-[var(--accent)] text-2xl text-[var(--accent-ink)]">
                      <i className={achievement.icon} aria-hidden="true" />
                    </span>

                    <h3 className="mt-5 font-display text-2xl font-extrabold">
                      {achievement.title}
                    </h3>
                    <p className="mt-1 text-sm font-bold opacity-90">{achievement.event}</p>
                    <p className="mt-0.5 text-sm opacity-75">{achievement.organization}</p>
                    <p className="mt-4 text-sm leading-relaxed opacity-85">
                      {achievement.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={150}>
            <div className="card flex h-full flex-col rounded-3xl p-6 sm:p-7">
              <h3 className="font-display text-lg font-extrabold text-[var(--ink)]">
                Certifications
              </h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Verified learning outside the classroom.
              </p>

              <ul className="mt-5 space-y-4">
                {certifications.map((certification) => (
                  <li
                    key={certification.title}
                    className="flex items-start gap-4 rounded-2xl border-2 border-[var(--line)] bg-[var(--tint-blue)] p-4"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] text-lg text-[var(--primary)]">
                      <i className={certification.icon} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[var(--ink)]">{certification.title}</p>
                      <p className="mt-0.5 text-xs text-[var(--muted)]">{certification.issuer}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-auto border-t-2 border-[var(--line)] pt-5">
                <h4 className="text-xs font-bold uppercase tracking-wide text-[var(--muted)]">
                  Focus areas
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {education.focus.map((area) => (
                    <li
                      key={area}
                      className="rounded-lg border-2 border-[var(--line)] bg-[var(--tint-yellow)] px-2.5 py-1 text-xs font-bold text-[var(--ink)]"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
