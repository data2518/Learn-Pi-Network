/**
 * Thai content for the "ประวัติความเป็นมา (History)" detail modal.
 * DRAFT wording: replace with the association's official text. Only the
 * founder name and title come from the association; milestones, vision and
 * mission are placeholders written to fit the association's stated goals.
 */

/** Value sent when the History card is tapped. */
export const HISTORY_VALUE = "ประวัติความเป็นมา (History)"

export type HistoryMilestone = { year: string; heading: string; body: string }

export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    year: "ปีที่ 1",
    heading: "จุดเริ่มต้นและการสร้างความเข้าใจ",
    body: "รวมกลุ่มสมาชิกที่สนใจ Pi Network และเริ่มแลกเปลี่ยนความรู้เรื่องเศรษฐกิจดิจิทัลอย่างปลอดภัยในชุมชน",
  },
  {
    year: "ปีที่ 2",
    heading: "ขยายเครือข่ายและสร้างกิจกรรม",
    body: "จัดอบรม จัดบูธ และกิจกรรมสร้างการรับรู้ พร้อมเชื่อมโยงสมาชิก ผู้ประกอบการ และชุมชนท้องถิ่นเข้าด้วยกัน",
  },
  {
    year: "ปีที่ 3",
    heading: "ก่อตั้งสมาคมและเปิดสำนักงาน",
    body: "จัดตั้งสมาคมเครือข่าย Pi เพื่อพัฒนาชุมชนเศรษฐกิจไทย และเปิดสำนักงานที่อำเภอสามชุก จังหวัดสุพรรณบุรี",
  },
]

export const HISTORY_VISION =
  "ขุด Pi สร้างโอกาส สร้างอนาคตเศรษฐกิจไทย ด้วยความรู้ ความร่วมมือ และชุมชนที่เข้มแข็ง"

export const HISTORY_MISSIONS: string[] = [
  "เผยแพร่ความรู้เรื่อง Pi Network และเศรษฐกิจดิจิทัลอย่างถูกต้องและปลอดภัย",
  "สร้างวิทยากรจิตอาสาเพื่อถ่ายทอดความรู้สู่ชุมชน",
  "ส่งเสริมให้ชุมชนใช้ Pi เป็นเครื่องมือเสริมการค้าขายและสร้างรายได้ในท้องถิ่น",
  "เป็นศูนย์กลางประสานงานระหว่างสมาชิก ผู้ประกอบการ และหน่วยงานที่สนใจ",
  "บริหารงานด้วยความโปร่งใสและขยายเครือข่ายสู่ชุมชนทั่วประเทศไทย",
]

export const HISTORY_FOUNDER = {
  name: "นายบำรุง อภิเดช",
  roles: ["นายกสมาคม", "ประธานองค์การเครือข่าย"],
}

/** Plain-text version used by the "Copy Text" button. */
export function buildHistoryPlainText(labels: {
  title: string
  history: string
  vision: string
  mission: string
  founder: string
}): string {
  const lines: string[] = [labels.title, "", labels.history]
  HISTORY_MILESTONES.forEach((m) => {
    lines.push(`${m.year}: ${m.heading} - ${m.body}`)
  })
  lines.push("", labels.vision, HISTORY_VISION, "", labels.mission)
  HISTORY_MISSIONS.forEach((m, i) => lines.push(`${i + 1}. ${m}`))
  lines.push("", labels.founder, `${HISTORY_FOUNDER.name} (${HISTORY_FOUNDER.roles.join(" / ")})`)
  return lines.join("\n")
}
