export interface GalleryImage {
  id: string
  src: string
  /** Fixed Thai caption (proper names and event details, intentionally not translated). */
  caption: string
}

// Direct image URLs, in display order.
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "activity-1",
    src: "https://s.imgz.io/2026/11/25/1cdc1ec93d5e76f80.webp",
    caption: "เปิดสำนักงานสมาคม 27 พ.ย. 69 อ.สามชุก จ.สุพรรณบุรี",
  },
  {
    id: "activity-2",
    src: "https://s.imgz.io/2026/11/25/2273ca1b3c5fbbc61.webp",
    caption: "เสื้อกั๊กสมาคม",
  },
  {
    id: "activity-3",
    src: "https://s.imgz.io/2026/11/25/3075045a6edd91aa4.webp",
    caption: "Pi Network",
  },
  {
    id: "activity-4",
    src: "https://s.imgz.io/2026/11/25/4edef4808fc01cbbd.webp",
    caption: "นายกสมาคม บำรุง อภิเดช",
  },
]
