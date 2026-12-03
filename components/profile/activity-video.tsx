"use client"

import { ExternalLink } from "lucide-react"
import { useI18n } from "@/components/i18n/language-provider"

interface ActivityVideoProps {
  /** Original share URL, used unchanged for the "open on YouTube" button. */
  url?: string
  /** YouTube video id used for the embedded player. */
  videoId?: string
  /** Section heading; defaults to the translated "video.title". */
  heading?: string
  /** Caption and iframe title; defaults to the translated "video.eventTitle". */
  title?: string
  /** Unique suffix so several sections on one page keep distinct aria ids. */
  idSuffix?: string
}

/** Responsive 16:9 YouTube embed with an "open in new tab" button. */
export function ActivityVideo({
  url = "https://youtu.be/W0APQkZ8QMk",
  videoId = "W0APQkZ8QMk",
  heading,
  title: titleProp,
  idSuffix = "1",
}: ActivityVideoProps = {}) {
  const { t } = useI18n()
  const title = titleProp ?? t("video.eventTitle")
  const VIDEO_URL = url
  const VIDEO_EMBED_URL = `https://www.youtube.com/embed/${videoId}`
  const headingId = `activity-video-title-${idSuffix}`

  return (
    <section
      className="mt-6 rounded-[20px] border border-purple-100 bg-white p-4 shadow-sm"
      aria-labelledby={headingId}
    >
      <h3 id={headingId} className="mb-3 text-sm font-bold text-[#6A0DAD] font-heading">
        {heading ?? t("video.title")}
      </h3>

      <div className="aspect-video w-full overflow-hidden rounded-[20px] border-2 border-[#FFD700] bg-[#1E0A3C] shadow-lg">
        <iframe
          src={VIDEO_EMBED_URL}
          title={title}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </div>

      <p className="mt-2 px-2 text-center text-sm font-semibold leading-relaxed text-[#2D1B4E] text-pretty">{title}</p>

      <a
        href={VIDEO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[14px] bg-[#FFD700] px-4 py-3 text-[1.0625rem] font-extrabold text-[#1E0A3C] shadow-md transition-transform hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6A0DAD]/40"
      >
        <ExternalLink size={18} aria-hidden="true" className="shrink-0" />
        <span>{t("video.open")}</span>
        <span className="sr-only">{t("video.newTab")}</span>
      </a>
    </section>
  )
}
