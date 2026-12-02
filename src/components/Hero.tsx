import { useState } from 'react'
import { profile, stats } from '../data/portfolio'
import { useTypewriter } from '../hooks/useTypewriter'
import { asset } from '../lib/asset'

export default function Hero() {
  const typed = useTypewriter(profile.roles)
  const article = /^[aeiou]/i.test(typed) ? 'an' : 'a'
  const [photoSrc, setPhotoSrc] = useState(asset(profile.photo))

  const handlePhotoError = () => {
    const fallback = asset(profile.photoPlaceholder)
    if (photoSrc !== fallback) setPhotoSrc(fallback)
  }

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-40"
    >
      <div
        className="pointer-events-none absolute -left-16 top-28 -z-10 h-40 w-40 animate-spin-slow border-2 border-[var(--line)] bg-[var(--accent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 top-44 -z-10 h-56 w-56 animate-spin-slow-reverse rounded-full border-2 border-[var(--line)] border-t-4 border-t-[var(--primary)] bg-[var(--tint-blue)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 left-1/4 -z-10 h-24 w-24 animate-spin-slow border-2 border-[var(--line)] bg-[var(--tint-green)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-6 top-24 -z-10 h-14 w-14 animate-spin-slow-reverse bg-[var(--accent)] drop-shadow-[3px_3px_0_var(--shadow)] sm:right-12 sm:top-28 sm:h-20 sm:w-20"
        style={{
          clipPath:
            'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
        }}
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:gap-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-bold text-[var(--ink)] shadow-[2px_2px_0_var(--shadow)]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="text-[var(--primary)]">{profile.firstName}</span>
            <span className="block text-[var(--ink)]">Macahibag.</span>
          </h1>

          <p className="mt-5 min-h-[1.75rem] text-lg font-medium text-[var(--ink)] sm:text-xl">
            <span className="text-[var(--muted)]">I&apos;m {article} </span>
            <span className="font-bold text-[var(--ink)]">{typed}</span>
            <span className="ml-0.5 animate-caret font-light text-[var(--primary)]" aria-hidden="true">
              |
            </span>
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)]">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              <i className="fa-solid fa-diagram-project" aria-hidden="true" />
              View Projects
            </a>
            <a
              href={asset(profile.resume)}
              download="John-Floyd-Macahibag-Resume.pdf"
              className="btn btn-secondary"
            >
              <i className="fa-solid fa-download" aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-bold text-[var(--muted)] transition-colors hover:text-[var(--primary)]"
            >
              <i className="fa-regular fa-envelope" aria-hidden="true" />
              Email me
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[var(--muted)]">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 font-semibold text-[var(--muted)] transition-colors hover:text-[var(--primary)]"
            >
              <i className="fa-brands fa-github text-base" aria-hidden="true" />
              github.com/{profile.githubUsername}
            </a>
            <span className="inline-flex items-center gap-2">
              <i className="fa-solid fa-location-dot text-[var(--primary)]" aria-hidden="true" />
              {profile.location}
            </span>
          </div>

          <dl className="mt-8 grid max-w-lg grid-cols-3 gap-2.5 sm:mt-10 sm:gap-3">
            {stats.map((stat) => (
              <div key={stat.label} className="card card-hover rounded-2xl p-3 sm:p-3.5">
                <i className={`${stat.icon} text-[var(--primary)]`} aria-hidden="true" />
                <dt className="mt-2 text-[11px] font-medium text-[var(--muted)] sm:text-xs">
                  {stat.label}
                </dt>
                <dd className="font-display text-base font-extrabold text-[var(--ink)] sm:text-lg">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div
            className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border-2 border-[var(--line)] bg-[var(--accent)]"
            aria-hidden="true"
          />
          <div className="card relative overflow-hidden rounded-[2rem] p-2">
            <img
              src={photoSrc}
              onError={handlePhotoError}
              alt={`Portrait of ${profile.name}`}
              width={640}
              height={640}
              className="aspect-square w-full rounded-[1.5rem] border-2 border-[var(--line)] object-cover"
              loading="eager"
              decoding="async"
            />
            <div className="pointer-events-none absolute inset-x-2 bottom-2 rounded-b-[1.5rem] border-t-2 border-[var(--accent)] bg-[#0b1220] p-5 pt-10">
              <p className="font-display text-base font-bold text-white">{profile.name}</p>
              <p className="text-[11px] leading-snug text-slate-300 sm:text-xs">
                {profile.headline}
              </p>
            </div>
          </div>

          <div className="card absolute left-1 top-4 flex animate-float items-center gap-2 rounded-2xl p-2.5 sm:left-auto sm:-right-3 sm:top-10 sm:gap-3 sm:p-3">
            <span className="grid h-8 w-8 place-items-center rounded-xl border-2 border-[var(--line)] bg-[var(--accent)] text-[var(--accent-ink)] sm:h-10 sm:w-10">
              <i className="fa-solid fa-trophy" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[10px] font-medium text-[var(--muted)] sm:text-xs">PSC XI 2026</p>
              <p className="text-xs font-bold text-[var(--ink)] sm:text-sm">Top 4 Overall</p>
            </div>
          </div>

          <div className="card absolute right-1 top-4 flex animate-float-slow items-center gap-2 rounded-2xl p-2.5 sm:right-auto sm:-left-4 sm:bottom-32 sm:top-auto sm:gap-3 sm:p-3">
            <span className="grid h-8 w-8 place-items-center rounded-xl border-2 border-[var(--line)] bg-[var(--primary)] text-[var(--primary-contrast)] sm:h-10 sm:w-10">
              <i className="fa-solid fa-code" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[10px] font-medium text-[var(--muted)] sm:text-xs">Shipped</p>
              <p className="text-xs font-bold text-[var(--ink)] sm:text-sm">3+ Projects</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
