export type MemberType = "annual" | "lifetime"

export interface Member {
  /** ลำดับที่ */
  no: number
  /** ชื่อ-สกุล */
  name: string
  /** ทะเบียนสมาชิกเลขที่ */
  regNo: string
  /** ค่าธรรมเนียม (baht) */
  fee: number
  /** annual = รายปี 40, lifetime = ตลอดชีพ 300 */
  type: MemberType
  /** วันที่สมัคร, e.g. "27 พ.ย. 2569" */
  joinedAt: string
}

export const MEMBERS_VALUE = "สมาชิกของสมาคมเครือข่าย Pi"
export const MEMBERS_TITLE = "หมายเลขทะเบียนสมาชิกของสมาคมเครือข่าย Pi เพื่อพัฒนาชุมชนเศรษฐกิจไทย"
export const BOARD_IMAGE_URL = "https://i.postimg.cc/1zQ4J0xf/303477.jpg"

export const MEMBER_TYPE_LABEL: Record<MemberType, string> = {
  annual: "รายปี 40",
  lifetime: "ตลอดชีพ 300",
}

/** Add the 198 member records here, in order. The table and search read from this list. */
export const MEMBERS: Member[] = []
