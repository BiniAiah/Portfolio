import { useEffect, useMemo, useState } from 'react'
import { navItems } from '../data/portfolio'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { useTheme } from '../hooks/useTheme'
import { asset } from '../lib/asset'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const sectionIds = useMemo(() => navItems.map((item) => item.id), [])
  const activeId = useScrollSpy(sectionIds)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setProgress(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b-2 border-[var(--line)] bg-[var(--surface)] shadow-[0_4px_0_var(--shadow)]'
          : 'bg-transparent'
      }`}
    >
      <div className="h-1 w-full bg-[var(--tint-blue)]" aria-hidden="true">
        <div
          className="h-full bg-[var(--primary)] transition-[width] duration-150"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Primary"
      >
        <a
          href="#home"
          className="group flex items-center gap-2.5"
          aria-label="John Floyd Macahibag — back to top"
        >
          <span className="h-9 w-14 overflow-hidden rounded-lg border-2 border-[var(--line)] shadow-[2px_2px_0_var(--shadow)] transition-transform duration-300 group-hover:-rotate-6">
            <img
              src={asset('assets/images/logo.png')}
              alt=""
              width={1536}
              height={1024}
              className="h-full w-full scale-125 object-cover object-center"
            />
          </span>
          <span className="hidden font-display text-sm font-bold tracking-tight text-[var(--ink)] sm:block">
            John Floyd<span className="text-[var(--primary)]">.</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeId === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-full border-2 px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'border-[var(--line)] bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'border-transparent text-[var(--muted)] hover:bg-[var(--tint-blue)] hover:text-[var(--ink)]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border-2 border-[var(--line)] bg-[var(--primary)] px-4 py-2 text-sm font-bold text-[var(--primary-contrast)] shadow-[2px_2px_0_var(--shadow)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 sm:inline-flex"
          >
            Let&apos;s talk
            <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            className="grid h-10 w-10 place-items-center rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-[2px_2px_0_var(--shadow)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'dark'}
          >
            <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-[2px_2px_0_var(--shadow)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'}`} aria-hidden="true" />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          open ? 'visible max-h-[28rem] opacity-100' : 'invisible max-h-0 opacity-0'
        }`}
      >
        <ul className="space-y-1 border-t-2 border-[var(--line)] bg-[var(--surface)] px-4 pb-5 pt-3 sm:px-6">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                aria-current={activeId === item.id ? 'location' : undefined}
                className={`flex items-center justify-between rounded-xl border-2 px-4 py-3 text-sm font-semibold transition-colors ${
                  activeId === item.id
                    ? 'border-[var(--line)] bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'border-transparent text-[var(--ink)] hover:bg-[var(--tint-blue)]'
                }`}
              >
                {item.label}
                <i className="fa-solid fa-arrow-right text-xs opacity-50" aria-hidden="true" />
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl border-2 border-[var(--line)] bg-[var(--primary)] px-4 py-3 text-sm font-bold text-[var(--primary-contrast)]"
            >
              <i className="fa-solid fa-envelope" aria-hidden="true" />
              Email me
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
