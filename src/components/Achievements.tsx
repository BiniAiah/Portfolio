import { useState } from 'react'
import { achievements, certifications, education } from '../data/portfolio'
import { asset } from '../lib/asset'
import GalleryModal from './GalleryModal'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import type { Achievement } from '../data/portfolio'

export default function Achievements() {
  const [gallery, setGallery] = useState<{ title: string; images: string[] } | null>(null)
  const [galleryIndex, setGalleryIndex] = useState(0)

  const openGallery = (achievement: Achievement) => {
    if (!achievement.gallery?.length) return
    setGallery({ title: achievement.title, images: achievement.gallery })
    setGalleryIndex(0)
  }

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
            {achievements.map((achievement) => {
              const hasGallery = Boolean(achievement.gallery?.length)
              const cover = achievement.gallery?.[0]

              return (
                <Reveal key={achievement.title}>
                  <article
                    onClick={hasGallery ? () => openGallery(achievement) : undefined}
                    className={`relative overflow-hidden rounded-3xl border-2 border-[var(--line)] bg-[var(--primary)] p-7 shadow-[6px_6px_0_var(--shadow)] sm:p-8 ${
                      cover ? 'text-white' : 'text-[var(--primary-contrast)]'
                    } ${hasGallery ? 'card-hover cursor-pointer' : ''}`}
                  >
                    {cover ? (
                      <>
                        <img
                          src={asset(cover)}
                          alt=""
                          className="absolute inset-0 h-full w-full object-cover"
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="absolute inset-0 bg-[#0b1220]/85" aria-hidden="true" />
                      </>
                    ) : null}

                    <div className="relative">
                      <div className="flex items-center justify-between gap-4">
                        <span className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--line)] bg-[var(--accent)] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[var(--accent-ink)]">
                          <i className="fa-solid fa-star" aria-hidden="true" />
                          Highlight
                        </span>
                        <span className="font-display text-sm font-bold opacity-80">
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

                      {hasGallery ? (
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation()
                            openGallery(achievement)
                          }}
                          className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-white/40 bg-black/30 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-black/50"
                        >
                          <i className="fa-solid fa-images" aria-hidden="true" />
                          View photos ({achievement.gallery?.length})
                          <i
                            className="fa-solid fa-arrow-up-right-from-square text-[10px]"
                            aria-hidden="true"
                          />
                        </button>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
              )
            })}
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

        {gallery ? (
          <GalleryModal
            title={gallery.title}
            images={gallery.images}
            index={galleryIndex}
            onIndexChange={setGalleryIndex}
            onClose={() => setGallery(null)}
          />
        ) : null}
      </div>
    </section>
  )
}
