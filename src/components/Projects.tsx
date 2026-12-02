import { projects, profile } from '../data/portfolio'
import { useGithubRepos } from '../hooks/useGithubRepos'
import { asset } from '../lib/asset'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import type { Project } from '../data/portfolio'

function projectUrl(project: Project) {
  return project.github ?? profile.github
}

function ProjectSource() {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-bold text-[var(--ink)] transition-colors group-hover:text-[var(--primary)]">
      <i className="fa-brands fa-github" aria-hidden="true" />
      View on GitHub
      <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" aria-hidden="true" />
    </span>
  )
}

function formatUpdated(value: string) {
  return new Date(value).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export default function Projects() {
  const featured = projects.find((project) => project.featured) ?? projects[0]
  const rest = projects.filter((project) => project.id !== featured.id)
  const { repos, loading, error } = useGithubRepos()
  const visibleRepos = repos.slice(0, 6)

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
          <a
            href={projectUrl(featured)}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Open ${featured.title} on GitHub`}
            className="card card-hover group grid overflow-hidden rounded-3xl"
          >
            <div className="relative aspect-[2/1] overflow-hidden border-b-2 border-[var(--line)] bg-[var(--tint-blue)]">
              <img
                src={asset(featured.image)}
                alt={featured.imageAlt}
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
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
                <h3 className="font-display text-2xl font-extrabold text-[var(--ink)] transition-colors group-hover:text-[var(--primary)]">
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
                <ProjectSource />
              </div>
            </div>
          </a>
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, index) => (
            <Reveal key={project.id} delay={index * 120}>
              <a
                href={projectUrl(project)}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Open ${project.title} on GitHub`}
                className="card card-hover group flex h-full flex-col overflow-hidden rounded-3xl"
              >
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

                  <h3 className="mt-3 font-display text-xl font-extrabold text-[var(--ink)] transition-colors group-hover:text-[var(--primary)]">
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
                    <ProjectSource />
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="pill pill-accent">
                <i className="fa-brands fa-github" aria-hidden="true" />
                Live from GitHub
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold text-[var(--ink)]">
                Fresh repositories
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
                Pulled automatically from github.com/{profile.githubUsername}. New public
                repositories appear here without editing the site.
              </p>
            </div>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-secondary self-start sm:self-auto"
            >
              <i className="fa-brands fa-github" aria-hidden="true" />
              Visit GitHub
              <i className="fa-solid fa-arrow-up-right-from-square text-xs" aria-hidden="true" />
            </a>
          </div>

          {loading ? (
            <div
              className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              aria-label="Loading GitHub repositories"
            >
              {[0, 1, 2].map((index) => (
                <div key={index} className="card animate-pulse rounded-2xl p-5">
                  <div className="h-10 w-10 rounded-xl border-2 border-[var(--line)] bg-[var(--tint-blue)]" />
                  <div className="mt-4 h-4 w-2/3 rounded bg-[var(--tint-blue)]" />
                  <div className="mt-3 h-3 w-full rounded bg-[var(--tint-blue)]" />
                  <div className="mt-2 h-3 w-4/5 rounded bg-[var(--tint-blue)]" />
                </div>
              ))}
            </div>
          ) : null}

          {!loading && error ? (
            <div className="card mt-6 rounded-2xl p-5">
              <p className="flex items-start gap-3 text-sm text-[var(--muted)]">
                <i
                  className="fa-solid fa-triangle-exclamation mt-0.5 text-amber-500"
                  aria-hidden="true"
                />
                {error} The GitHub API may be rate-limited for now.
              </p>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[var(--ink)] transition-colors hover:text-[var(--primary)]"
              >
                <i className="fa-brands fa-github" aria-hidden="true" />
                Open GitHub profile
                <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" aria-hidden="true" />
              </a>
            </div>
          ) : null}

          {!loading && !error && visibleRepos.length === 0 ? (
            <div className="card mt-6 rounded-2xl p-5 text-sm text-[var(--muted)]">
              No public repositories found yet. New repos will appear here automatically.
            </div>
          ) : null}

          {!loading && !error && visibleRepos.length > 0 ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Open ${repo.name} on GitHub`}
                  className="card card-hover group flex h-full flex-col rounded-2xl p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-[var(--line)] bg-[var(--primary)] text-[var(--primary-contrast)]">
                      <i className="fa-brands fa-github" aria-hidden="true" />
                    </span>
                    <i
                      className="fa-solid fa-arrow-up-right-from-square text-xs text-[var(--muted)] transition-colors group-hover:text-[var(--primary)]"
                      aria-hidden="true"
                    />
                  </div>

                  <h4 className="mt-4 break-words font-display text-lg font-extrabold text-[var(--ink)]">
                    {repo.name}
                  </h4>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--muted)]">
                    {repo.description || 'No description yet.'}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-4 text-xs font-semibold text-[var(--muted)]">
                    {repo.language ? (
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="h-2 w-2 rounded-full bg-[var(--primary)]"
                          aria-hidden="true"
                        />
                        {repo.language}
                      </span>
                    ) : null}
                    <span className="inline-flex items-center gap-1.5">
                      <i className="fa-solid fa-star text-amber-500" aria-hidden="true" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <i className="fa-regular fa-clock" aria-hidden="true" />
                      {formatUpdated(repo.updated_at)}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  )
}
