import { projects, profile } from '../data/portfolio'
import { asset } from '../lib/asset'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import type { Project } from '../data/portfolio'

function ProjectLinks({ project }: { project: Project }) {
  if (project.github) {
    return (
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer noopener"
        className="inline-flex items-center gap-2 text-sm font-bold text-[var(--ink)] transition-colors hover:text-[var(--primary)]"
      >
        <i className="fa-brands fa-github" aria-hidden="true" />
        View on GitHub
      </a>
    )
  }

  return (
    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)]">
      <i className="fa-solid fa-lock" aria-hidden="true" />
      Source available on request
    </span>
  )
}

export default function Projects() {
  const featured = projects.find((project) => project.featured) ?? projects[0]
  const rest = projects.filter((project) => project.id !== featured.id)

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Project experience"
            icon="fa-solid fa-diagram-project"
            title="Systems I've"
            accent="designed & shipped."
            description="Academic and client projects spanning logistics, biometric verification, and business operations."
          />
        </Reveal>

        <Reveal className="mt-12">
          <article className="card card-hover group grid overflow-hidden rounded-3xl">
            <div className="relative aspect-[2/1] overflow-hidden border-b-2 border-[var(--line)] bg-[var(--tint-blue)]">
              <img
                src={asset(featured.image)}
                alt={featured.imageAlt}
                className="h-full w-full object-cover object-center"
                    loading="eager"
                decoding="async"
              />
            </div>

            <div className="flex flex-col p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[var(--muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <i className="fa-regular fa-calendar" aria-hidden="true" />
                  {featured.period}
                </span>
                <span className="h-1 w-1 rounded-full bg-[var(--line)]" aria-hidden="true" />
                <span>{featured.role}</span>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-extrabold text-[var(--ink)]">
                  {featured.title}
                </h3>
                <span className="pill pill-accent">
                  <i className="fa-solid fa-star" aria-hidden="true" />
                  Featured
                </span>
              </div>
              <p className="mt-1 text-sm font-bold text-[var(--primary)]">{featured.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                {featured.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {featured.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2.5 text-sm text-[var(--muted)]">
                    <i
                      className="fa-solid fa-circle-check mt-0.5 text-xs text-emerald-500"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-5 flex flex-wrap gap-2">
                {featured.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border-2 border-[var(--line)] bg-[var(--tint-blue)] px-2.5 py-1 text-xs font-bold text-[var(--ink)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center justify-between gap-4 border-t-2 border-[var(--line)] pt-5">
                <span className="text-xs font-medium text-[var(--muted)]">
                  {featured.organization}
                </span>
                <ProjectLinks project={featured} />
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((project, index) => (
            <Reveal key={project.id} delay={index * 120}>
              <article className="card card-hover group flex h-full flex-col overflow-hidden rounded-3xl">
                <div className="relative overflow-hidden border-b-2 border-[var(--line)] bg-[var(--tint-blue)]">
                  <img
                    src={asset(project.image)}
                    alt={project.imageAlt}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="eager"
                    decoding="async"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[var(--muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <i className="fa-regular fa-calendar" aria-hidden="true" />
                      {project.period}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-[var(--line)]" aria-hidden="true" />
                    <span>{project.role}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-extrabold text-[var(--ink)]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-[var(--primary)]">{project.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {project.highlights.slice(1).map((highlight) => (
                      <li key={highlight} className="flex gap-2.5 text-sm text-[var(--muted)]">
                        <i
                          className="fa-solid fa-circle-check mt-0.5 text-xs text-emerald-500"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-lg border-2 border-[var(--line)] bg-[var(--tint-blue)] px-2.5 py-1 text-xs font-bold text-[var(--ink)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-center justify-between gap-4 border-t-2 border-[var(--line)] pt-5">
                    <span className="text-xs font-medium text-[var(--muted)]">
                      {project.organization}
                    </span>
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-secondary"
          >
            <i className="fa-brands fa-github" aria-hidden="true" />
            More on GitHub
            <i className="fa-solid fa-arrow-up-right-from-square text-xs" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
