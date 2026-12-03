import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { asset } from '../lib/asset'

interface GalleryModalProps {
  title: string
  images: string[]
  index: number
  onIndexChange: (index: number) => void
  onClose: () => void
}

export default function GalleryModal({
  title,
  images,
  index,
  onIndexChange,
  onClose,
}: GalleryModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const preloadersRef = useRef<HTMLImageElement[]>([])
  const total = images.length
  const current = images[index]

  const goTo = (next: number) => onIndexChange((next + total) % total)

  useEffect(() => {
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
    closeRef.current?.focus()
    return () => trigger?.focus()
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onIndexChange((index - 1 + total) % total)
      if (event.key === 'ArrowRight') onIndexChange((index + 1) % total)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [index, total, onClose, onIndexChange])

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  useEffect(() => {
    preloadersRef.current = images.map((image) => {
      const preload = new Image()
      preload.src = asset(image)
      return preload
    })
  }, [images])

  if (!current) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${title} photo gallery`}
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border-2 border-[var(--line)] bg-[var(--surface)] shadow-[8px_8px_0_var(--shadow)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b-2 border-[var(--line)] p-4 sm:p-5">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--muted)]">
              Photo gallery
            </p>
            <h3 className="truncate font-display text-lg font-extrabold text-[var(--ink)]">
              {title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo gallery"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-[2px_2px_0_var(--shadow)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex min-h-0 items-center justify-center bg-[#0b1220]">
          <img
            key={current}
            src={asset(current)}
            alt={`${title} photo ${index + 1} of ${total}`}
            className="max-h-[52vh] w-full object-contain sm:max-h-[60vh]"
          />

          {total > 1 ? (
            <>
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                aria-label="Previous photo"
                className="absolute left-3 grid h-11 w-11 place-items-center rounded-full border-2 border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-[2px_2px_0_var(--shadow)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
              >
                <i className="fa-solid fa-chevron-left" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                aria-label="Next photo"
                className="absolute right-3 grid h-11 w-11 place-items-center rounded-full border-2 border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-[2px_2px_0_var(--shadow)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
              >
                <i className="fa-solid fa-chevron-right" aria-hidden="true" />
              </button>
              <span className="absolute bottom-3 right-3 rounded-full border-2 border-white/20 bg-black/70 px-3 py-1 text-xs font-bold text-white">
                {index + 1} / {total}
              </span>
            </>
          ) : null}
        </div>

        {total > 1 ? (
          <div className="flex gap-2 overflow-x-auto border-t-2 border-[var(--line)] p-3 sm:p-4">
            {images.map((image, imageIndex) => (
              <button
                key={image}
                type="button"
                onClick={() => onIndexChange(imageIndex)}
                aria-label={`View photo ${imageIndex + 1}`}
                aria-current={imageIndex === index ? 'true' : undefined}
                className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 bg-[var(--tint-blue)] transition-opacity ${
                  imageIndex === index
                    ? 'border-[var(--primary)] opacity-100'
                    : 'border-[var(--line)] opacity-60 hover:opacity-100'
                }`}
              >
                <i
                  className="fa-solid fa-image absolute inset-0 grid place-items-center text-[var(--muted)] opacity-40"
                  aria-hidden="true"
                />
                <img
                  src={asset(image)}
                  alt=""
                  className="relative h-full w-full object-cover"
                  decoding="async"
                />
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>,
    document.body,
  )
}
