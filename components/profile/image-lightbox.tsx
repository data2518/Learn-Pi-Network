"use client"

import type React from "react"
import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import type { GalleryImage } from "@/lib/association-gallery"
import { useI18n } from "@/components/i18n/language-provider"

interface ImageLightboxProps {
  images: GalleryImage[]
  index: number
  onIndexChange: (index: number) => void
  onClose: () => void
}

interface View {
  scale: number
  x: number
  y: number
}

const MIN_SCALE = 1
const MAX_SCALE = 4
const SWIPE_THRESHOLD = 60
const RESET_VIEW: View = { scale: 1, x: 0, y: 0 }

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

/** Fullscreen viewer: pinch-zoom, pan when zoomed, swipe to change image, close button. */
export function ImageLightbox({ images, index, onIndexChange, onClose }: ImageLightboxProps) {
  const [view, setView] = useState<View>(RESET_VIEW)
  const viewRef = useRef<View>(RESET_VIEW)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const gesture = useRef({ startDistance: 0, startScale: 1, startX: 0, startY: 0, startView: RESET_VIEW, moved: false })

  const { t } = useI18n()
  const image = images[index]
  const caption = image.caption

  const updateView = useCallback((next: View) => {
    viewRef.current = next
    setView(next)
  }, [])

  const goTo = useCallback(
    (next: number) => {
      onIndexChange((next + images.length) % images.length)
    },
    [images.length, onIndexChange],
  )

  // Reset zoom whenever the displayed image changes.
  useEffect(() => {
    updateView(RESET_VIEW)
  }, [index, updateView])

  // Keyboard support and body scroll lock while open.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
      if (event.key === "ArrowLeft") goTo(index - 1)
      if (event.key === "ArrowRight") goTo(index + 1)
    }
    window.addEventListener("keydown", onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [index, goTo, onClose])

  const distanceBetweenPointers = () => {
    const [a, b] = Array.from(pointers.current.values())
    return Math.hypot(a.x - b.x, a.y - b.y)
  }

  const startSinglePointerGesture = (x: number, y: number) => {
    gesture.current.startX = x
    gesture.current.startY = y
    gesture.current.startView = viewRef.current
  }

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })

    if (pointers.current.size === 2) {
      gesture.current.startDistance = distanceBetweenPointers()
      gesture.current.startScale = viewRef.current.scale
      gesture.current.moved = true
    } else {
      gesture.current.moved = false
      startSinglePointerGesture(event.clientX, event.clientY)
    }
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(event.pointerId)) return
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })

    if (pointers.current.size === 2) {
      const scale = clamp(
        gesture.current.startScale * (distanceBetweenPointers() / gesture.current.startDistance),
        MIN_SCALE,
        MAX_SCALE,
      )
      updateView(scale === MIN_SCALE ? RESET_VIEW : { ...viewRef.current, scale })
      return
    }

    if (viewRef.current.scale > MIN_SCALE) {
      const { startX, startY, startView } = gesture.current
      updateView({
        scale: startView.scale,
        x: startView.x + (event.clientX - startX),
        y: startView.y + (event.clientY - startY),
      })
      gesture.current.moved = true
    }
  }

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(event.pointerId)) return
    const wasSingle = pointers.current.size === 1
    pointers.current.delete(event.pointerId)

    if (pointers.current.size === 1) {
      // Pinch ended with one finger left: continue as a pan from its position.
      const [remaining] = Array.from(pointers.current.values())
      startSinglePointerGesture(remaining.x, remaining.y)
      return
    }

    if (wasSingle && !gesture.current.moved && viewRef.current.scale === MIN_SCALE) {
      const deltaX = event.clientX - gesture.current.startX
      if (Math.abs(deltaX) > SWIPE_THRESHOLD) goTo(deltaX < 0 ? index + 1 : index - 1)
    }
  }

  const handleDoubleClick = () => {
    updateView(viewRef.current.scale > MIN_SCALE ? RESET_VIEW : { scale: 2.5, x: 0, y: 0 })
  }

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    const scale = clamp(viewRef.current.scale - event.deltaY * 0.002, MIN_SCALE, MAX_SCALE)
    updateView(scale === MIN_SCALE ? RESET_VIEW : { ...viewRef.current, scale })
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t("gallery.view", { caption })}
      className="fixed inset-0 z-[60] flex flex-col bg-black/95"
      style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <span className="text-sm font-semibold text-[#FFD700]" aria-live="polite">
          {images.length > 1 ? `${index + 1} / ${images.length}` : ""}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label={t("gallery.close")}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/25 active:scale-95"
        >
          <X size={22} />
        </button>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden"
        style={{ touchAction: "none" }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onDoubleClick={handleDoubleClick}
        onWheel={handleWheel}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={image.id}
          src={image.src || "/placeholder.svg"}
          alt={caption}
          draggable={false}
          referrerPolicy="no-referrer"
          className="max-h-full max-w-full select-none object-contain"
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
            transition: pointers.current.size === 0 ? "transform 0.2s ease-out" : "none",
          }}
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label={t("gallery.prev")}
              className="absolute start-2 hidden h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25 sm:flex"
            >
              <ChevronLeft size={24} className="rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label={t("gallery.next")}
              className="absolute end-2 hidden h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25 sm:flex"
            >
              <ChevronRight size={24} className="rtl:rotate-180" />
            </button>
          </>
        )}
      </div>

      <p className="px-6 py-4 text-center text-sm font-medium leading-relaxed text-white/90 text-pretty">
        {caption}
      </p>
    </div>
  )
}
