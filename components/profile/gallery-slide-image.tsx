"use client"

import { useState } from "react"
import { useI18n } from "@/components/i18n/language-provider"
import type { GalleryImage } from "@/lib/association-gallery"

interface GallerySlideImageProps {
  image: GalleryImage
  onOpen: () => void
}

/** Slide frame: loads the image eagerly, and shows an error message with a retry button if it fails. */
export function GallerySlideImage({ image, onOpen }: GallerySlideImageProps) {
  const { t } = useI18n()
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  // A changing query string forces the browser to refetch instead of reusing the failed response.
  const src = attempt === 0 ? image.src : `${image.src}?retry=${attempt}`

  const retry = () => {
    setFailed(false)
    setAttempt((current) => current + 1)
  }

  return (
    <div className="aspect-video w-full overflow-hidden rounded-[20px] border-2 border-[#FFD700] bg-[#1E0A3C] shadow-lg">
      {failed ? (
        <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
          <p className="text-base font-bold text-white">{t("gallery.error")}</p>
          <button
            type="button"
            onClick={retry}
            className="rounded-full bg-[#FFD700] px-5 py-2 text-base font-bold text-[#1E0A3C] transition-transform active:scale-95"
          >
            {t("gallery.retry")}
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={onOpen}
          aria-label={t("gallery.open", { caption: image.caption })}
          className="flex h-full w-full items-center justify-center transition-transform active:scale-[0.98]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={attempt}
            src={src || "/placeholder.svg"}
            alt={image.caption}
            loading="eager"
            referrerPolicy="no-referrer"
            decoding="async"
            draggable={false}
            onError={() => setFailed(true)}
            className="h-full w-full object-contain"
          />
        </button>
      )}
    </div>
  )
}
