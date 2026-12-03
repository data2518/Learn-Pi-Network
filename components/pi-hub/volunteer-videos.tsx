import { Play, ExternalLink } from "lucide-react"

interface VolunteerVideo {
  id: string
  title: string
  description: string
  url: string
}

const VOLUNTEER_VIDEOS: VolunteerVideo[] = [
  {
    id: "association-concept",
    title: "สมาคมเครือข่าย Pi เพื่อพัฒนาชุมชนเศรษฐกิจไทย",
    description: "แนวคิดเศรษฐกิจชุมชนและพี่เลี้ยงดิจิทัล",
    url: "https://youtu.be/BHpo1kQLcFQ",
  },
  {
    id: "extraordinary-meeting",
    title: "สรุปการประชุมใหญ่วิสามัญ ครั้งที่ 1/2569",
    description: "โครงสร้างและความโปร่งใสของสมาคมฯ",
    url: "https://youtu.be/7V9PvvZzPQ4",
  },
]

export function VolunteerVideos() {
  return (
    <section className="vol-section" aria-labelledby="vol-heading">
      <h2 id="vol-heading" className="vol-heading">
        เข้าร่วมอาสา
      </h2>
      <p className="vol-intro">ดูวิดีโอสั้น ๆ เพื่อทำความเข้าใจแนวคิดและการทำงานของสมาคม ก่อนเข้าร่วมเป็นอาสา</p>

      <div className="vol-grid">
        {VOLUNTEER_VIDEOS.map((video) => (
          <article key={video.id} className="vol-card">
            <span className="vol-icon" aria-hidden="true">
              <Play className="w-5 h-5" fill="currentColor" strokeWidth={2} />
            </span>
            <div className="vol-card-text">
              <h3 className="card-title text-pretty">{video.title}</h3>
              <p className="card-body text-pretty">{video.description}</p>
            </div>
            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="vol-button"
            >
              ดูวิดีโอบน YouTube
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span className="sr-only">(เปิดในแท็บใหม่)</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
