"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { GALLERY_IMAGES } from "@/lib/association-gallery"
import { GallerySlideImage } from "@/components/profile/gallery-slide-image"
import { ImageLightbox } from "@/components/profile/image-lightbox"
import { useI18n } from "@/components/i18n/language-provider"

const AUTOPLAY_MS = 4000
const TOTAL = GALLERY_IMAGES.length

const arrowClass =
  "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFD700] text-[#1E0A3C] shadow-lg transition-transform hover:brightness-105 active:scale-90"

/** Looping scroll-snap carousel: gold arrows, swipe, 4s autoplay (paused on touch), dots, fullscreen lightbox. */
export function ActivityCarousel() {
  const { t, dir } = useI18n()
  const trackRef = useRef<HTMLDivElement>(null)
  const activeRef = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [isTouching, setIsTouching] = useState(false)

  // In RTL the browser reports negative scrollLeft values, so flip the sign.
  const directionSign = dir === "rtl" ? -1 : 1

  const handleScroll = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const index = Math.round(Math.abs(track.scrollLeft) / track.clientWidth)
    activeRef.current = index
    setActiveIndex(index)
  }, [])

  const scrollToIndex = useCallback(
    (index: number, smooth = true) => {
      const track = trackRef.current
      if (!track) return
      const wrapped = (index + TOTAL) % TOTAL
      track.scrollTo({ left: directionSign * wrapped * track.clientWidth, behavior: smooth ? "smooth" : "auto" })
    },
    [directionSign],
  )

  const goNext = useCallback(() => scrollToIndex(activeRef.current + 1), [scrollToIndex])
  const goPrev = useCallback(() => scrollToIndex(activeRef.current - 1), [scrollToIndex])

  // Autoplay: stops while the user touches the carousel or the lightbox is open.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (isTouching || lightboxIndex !== null || prefersReducedMotion) return
    const timer = window.setInterval(goNext, AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [isTouching, lightboxIndex, goNext])

  const closeLightbox = useCallback(() => {
    if (lightboxIndex !== null) {
      // Keep the carousel on the image the user last viewed.
      requestAnimationFrame(() => scrollToIndex(lightboxIndex, false))
    }
    setLightboxIndex(null)
  }, [lightboxIndex, scrollToIndex])

  return (
    <section
      className="mt-6 rounded-[20px] border border-purple-100 bg-white p-4 shadow-sm"
      aria-labelledby="activity-gallery-title"
    >
      <h3 id="activity-gallery-title" className="mb-3 text-sm font-bold text-[#6A0DAD] font-heading">
        {t("gallery.title")}
      </h3>

      <div className="relative">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onTouchStart={() => setIsTouching(true)}
          onTouchEnd={() => setIsTouching(false)}
          onTouchCancel={() => setIsTouching(false)}
          onMouseEnter={() => setIsTouching(true)}
          onMouseLeave={() => setIsTouching(false)}
          role="group"
          aria-roledescription="carousel"
          aria-label={t("gallery.title")}
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {GALLERY_IMAGES.map((image, index) => (
            <figure
              key={image.id}
              role="group"
              aria-roledescription="slide"
              aria-label={t("gallery.slide", { n: index + 1, total: TOTAL })}
              className="w-full shrink-0 snap-center px-1 pb-3"
            >
              <GallerySlideImage image={image} onOpen={() => setLightboxIndex(index)} />
              <figcaption className="mt-2 px-8 text-center text-sm font-semibold leading-relaxed text-[#2D1B4E] text-pretty">
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <button type="button" onClick={goPrev} aria-label={t("gallery.prev")} className={`${arrowClass} start-2`}>
          <ChevronLeft size={22} strokeWidth={3} className="rtl:rotate-180" />
        </button>
        <button type="button" onClick={goNext} aria-label={t("gallery.next")} className={`${arrowClass} end-2`}>
          <ChevronRight size={22} strokeWidth={3} className="rtl:rotate-180" />
        </button>
      </div>

      <div className="mt-1 flex items-center justify-center gap-2" role="tablist" aria-label={t("gallery.select")}>
        {GALLERY_IMAGES.map((image, index) => {
          const isActive = index === activeIndex
          return (
            <button
              key={image.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={t("gallery.goTo", { n: index + 1 })}
              onClick={() => scrollToIndex(index)}
              className="flex h-6 items-center justify-center px-0.5"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${
                  isActive ? "w-6 bg-[#FFD700]" : "w-2 bg-[#B79BE0]"
                }`}
              />
            </button>
          )
        })}
      </div>

      {lightboxIndex !== null && (
        <ImageLightbox
          images={GALLERY_IMAGES}
          index={lightboxIndex}
          onIndexChange={setLightboxIndex}
          onClose={closeLightbox}
        />
      )}
    </section>
  )
}
