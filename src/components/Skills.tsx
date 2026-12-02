import { skillCategories } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-blue relative overflow-hidden border-y-2 border-[var(--line)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Technical skills"
            icon="fa-solid fa-layer-group"
            title="A toolkit built for"
            accent="real projects."
            description="Languages, databases, and ML tools I have used to design, build, and ship academic and client systems."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {skillCategories.map((category, index) => (
            <Reveal key={category.title} delay={index * 100}>
              <article className="card card-hover h-full rounded-3xl p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-[var(--line)] bg-[var(--primary)] text-lg text-[var(--primary-contrast)] shadow-[2px_2px_0_var(--shadow)]">
                    <i className={category.icon} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[var(--ink)]">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                      {category.description}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-bold text-[var(--ink)]"
                    >
                      <i className={`${skill.icon} text-sm text-[var(--primary)]`} aria-hidden="true" />
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
