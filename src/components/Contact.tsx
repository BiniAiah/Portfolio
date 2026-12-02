import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { profile } from '../data/portfolio'
import Reveal from './Reveal'

const contactChannels = [
  {
    label: 'Email',
    value: profile.email,
    href: profile.gmailCompose,
    icon: 'fa-solid fa-envelope',
    external: true,
  },
  {
    label: 'GitHub',
    value: `github.com/${profile.githubUsername}`,
    href: profile.github,
    icon: 'fa-brands fa-github',
    external: true,
  },
  {
    label: 'Location',
    value: profile.location,
    href: null,
    icon: 'fa-solid fa-location-dot',
    external: false,
  },
  {
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s+/g, '')}`,
    icon: 'fa-solid fa-phone',
    external: false,
  },
]

type FormStatus = 'idle' | 'success' | 'error'

const emptyForm = { name: '', email: '', message: '' }

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [feedback, setFeedback] = useState('')
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
    }
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()

    if (!name || !email || !message) {
      setStatus('error')
      setFeedback('Please fill in your name, email, and message.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error')
      setFeedback('Please enter a valid email address.')
      return
    }

    setStatus('success')
    setFeedback(`Thanks, ${name}! Your message has been received. I'll get back to you soon.`)
    setForm(emptyForm)
  }

  return (
    <section
      id="contact"
      className="section-blue relative overflow-hidden border-y-2 border-[var(--line)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="card relative overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-12">
            <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
              <div>
                <span className="pill pill-accent">
                  <i className="fa-solid fa-paper-plane" aria-hidden="true" />
                  Contact
                </span>

                <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
                  Let&apos;s build something <span className="text-[var(--primary)]">together.</span>
                </h2>

                <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--muted)]">
                  I&apos;m currently open to OJT placements and entry-level opportunities in web
                  development, database management, and machine learning. If you have a role or a
                  project in mind, my inbox is always open.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={profile.gmailCompose}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-primary"
                  >
                    <i className="fa-solid fa-envelope" aria-hidden="true" />
                    Send an email
                  </a>
                  <button type="button" onClick={copyEmail} className="btn btn-secondary" aria-live="polite">
                    <i
                      className={`fa-solid ${copied ? 'fa-check text-emerald-500' : 'fa-copy'}`}
                      aria-hidden="true"
                    />
                    {copied ? 'Copied!' : 'Copy email'}
                  </button>
                </div>

                <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)]">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  {profile.availability}
                </p>
              </div>

              <div className="rounded-2xl border-2 border-[var(--line)] bg-[var(--surface)] p-5 shadow-[4px_4px_0_var(--shadow)] sm:p-6">
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[var(--ink)]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, name: event.target.value }))
                      }
                      className="input"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[var(--ink)]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, email: event.target.value }))
                      }
                      className="input"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[var(--ink)]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, message: event.target.value }))
                      }
                      className="input resize-y"
                      placeholder="Tell me about the role or project..."
                    />
                  </div>

                  {status === 'success' ? (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border-2 border-[var(--line)] bg-[var(--tint-green)] p-4 text-sm font-semibold text-[var(--ink)] shadow-[2px_2px_0_var(--shadow)]"
                    >
                      <i
                        className="fa-solid fa-circle-check mt-0.5 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{feedback}</span>
                    </div>
                  ) : null}

                  {status === 'error' ? (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border-2 border-[var(--line)] bg-[var(--tint-red)] p-4 text-sm font-semibold text-[var(--ink)]"
                    >
                      <i
                        className="fa-solid fa-triangle-exclamation mt-0.5 text-red-600"
                        aria-hidden="true"
                      />
                      <span>{feedback}</span>
                    </div>
                  ) : null}

                  <button type="submit" className="btn btn-primary w-full justify-center">
                    <i className="fa-solid fa-paper-plane" aria-hidden="true" />
                    Send message
                  </button>
                  <p className="text-center text-xs text-[var(--muted)]">
                    Front-end demo — no data is sent or stored.
                  </p>
                </form>
              </div>
            </div>

            <ul className="mt-10 grid gap-3 border-t-2 border-[var(--line)] pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {contactChannels.map((channel) => {
                const content = (
                  <>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-[var(--line)] bg-[var(--tint-blue)] text-[var(--primary)]">
                      <i className={channel.icon} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wide text-[var(--muted)]">
                        {channel.label}
                      </p>
                      <p className="truncate text-sm font-semibold text-[var(--ink)]">
                        {channel.value}
                      </p>
                    </div>
                    {channel.href ? (
                      <i
                        className="fa-solid fa-arrow-up-right-from-square ml-auto text-xs text-[var(--muted)] transition-colors group-hover:text-[var(--primary)]"
                        aria-hidden="true"
                      />
                    ) : null}
                  </>
                )

                return (
                  <li key={channel.label}>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        {...(channel.external
                          ? { target: '_blank', rel: 'noreferrer noopener' }
                          : {})}
                        className="group flex items-center gap-4 rounded-2xl border-2 border-[var(--line)] bg-[var(--surface)] p-4 transition-colors hover:bg-[var(--tint-blue)]"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-2xl border-2 border-[var(--line)] bg-[var(--surface)] p-4">
                        {content}
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
