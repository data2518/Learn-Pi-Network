/**
 * Thai content for the "ทำไมการเป็นสมาชิกสมาคมฯ ถึงสำคัญสำหรับคุณ?" detail modal.
 * The quote, the five point names and the banner come from the association.
 * The one-line descriptions under each point are DRAFT wording: replace them
 * with the association's official text.
 */

/** Value sent when the membership card is tapped. */
export const MEMBERSHIP_VALUE = "ทำไมการเป็นสมาชิกสมาคมฯ ถึงสำคัญสำหรับคุณ?"

export const MEMBERSHIP_QUOTE =
  "เพราะพลังของคนคนเดียว ไม่เท่ากับพลังของสมาคมที่มีกฎหมายรองรับ"

export type MembershipPoint = { en: string; th: string; body: string }

export const MEMBERSHIP_POINTS: MembershipPoint[] = [
  {
    en: "Legitimacy",
    th: "ความถูกต้องตามกฎหมาย",
    body: "สมาคมมีกฎหมายรองรับ ทำให้การดำเนินงานและการประสานงานกับหน่วยงานต่าง ๆ น่าเชื่อถือ",
  },
  {
    en: "Security First",
    th: "ความปลอดภัยต้องมาก่อน",
    body: "ได้รับความรู้และคำแนะนำในการป้องกันการหลอกลวง และดูแลบัญชีและกระเป๋าอย่างปลอดภัย",
  },
  {
    en: "Real Pi Utility & Ecosystem",
    th: "การใช้งาน Pi จริงและระบบนิเวศ",
    body: "เชื่อมสมาชิกกับร้านค้าและชุมชนที่นำ Pi ไปใช้ได้จริง",
  },
  {
    en: "Bridging the Tech Gap",
    th: "ลดช่องว่างทางเทคโนโลยี",
    body: "มีพี่เลี้ยงและวิทยากรจิตอาสาช่วยสอนผู้เริ่มต้นและผู้ที่ไม่คุ้นเคยกับเทคโนโลยี",
  },
  {
    en: "Community Voting Rights",
    th: "สิทธิออกเสียงของชุมชน",
    body: "สมาชิกมีส่วนร่วมลงคะแนนและกำหนดทิศทางของสมาคมร่วมกัน",
  },
]

export const MEMBERSHIP_BANNER =
  "สิทธิประโยชน์สำหรับสมาชิกสมาคมเครือข่าย Pi: เปลี่ยนจากนักขุด เป็นผู้ขับเคลื่อนเศรษฐกิจดิจิทัลไทย"

/** Plain-text version used by the "Copy Text" button. */
export function buildMembershipPlainText(): string {
  const lines: string[] = [MEMBERSHIP_VALUE, "", `"${MEMBERSHIP_QUOTE}"`, ""]
  MEMBERSHIP_POINTS.forEach((p, i) => {
    lines.push(`${i + 1}. ${p.en} (${p.th}) - ${p.body}`)
  })
  lines.push("", `🚀 ${MEMBERSHIP_BANNER}`)
  return lines.join("\n")
}
