import type { LucideIcon } from "lucide-react"
import {
  Building2,
  Target,
  Users,
  Map,
  ShieldCheck,
  Link2,
  Flag,
  History,
} from "lucide-react"

/**
 * Structure only: ids, icons and block counts.
 * All visible text lives in lib/i18n/locales and is looked up with these keys:
 *   sec.<id>.title | sec.<id>.sub | sec.<id>.b<N>h | sec.<id>.b<N>b
 *   kb.<id>.title  | kb.<id>.sub
 */
export type KnowledgeItem = {
  id: string
  icon: LucideIcon
}

export type HomeSection = {
  id: string
  icon: LucideIcon
  blockCount: number
}

/** Four overview cards shown under the "General Info" tab. */
export const GENERAL_SECTIONS: HomeSection[] = [
  { id: "org-name", icon: Building2, blockCount: 2 },
  { id: "objectives", icon: Target, blockCount: 2 },
  { id: "roles", icon: Users, blockCount: 2 },
  { id: "scope", icon: Map, blockCount: 2 },
]

/** Three strategic cards linked by gold arrows below the overview cards. */
export const STRATEGIC_SECTIONS: HomeSection[] = [
  { id: "key-strengths", icon: ShieldCheck, blockCount: 2 },
  { id: "partnership", icon: Link2, blockCount: 2 },
  { id: "strategic-statement", icon: Flag, blockCount: 1 },
]

/** Order used by the "Next" button on detail pages. */
export const ALL_SECTIONS: HomeSection[] = [...GENERAL_SECTIONS, ...STRATEGIC_SECTIONS]

export const KNOWLEDGE_ITEMS: KnowledgeItem[] = [
  { id: "history", icon: History },
  { id: "membership", icon: ShieldCheck },
  { id: "members", icon: Users },
]
