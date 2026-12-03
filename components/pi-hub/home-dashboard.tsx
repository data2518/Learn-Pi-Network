"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Star, ChevronRight, Heart, ArrowDown } from "lucide-react"
import { APP_CONFIG } from "@/lib/app-config"
import {
  ALL_SECTIONS,
  GENERAL_SECTIONS,
  STRATEGIC_SECTIONS,
  KNOWLEDGE_ITEMS,
  type HomeSection,
} from "@/lib/pi-hub-data"
import { LineGroupCard } from "@/components/pi-hub/line-group-card"
import { VolunteerVideos } from "@/components/pi-hub/volunteer-videos"
import { SectionDetail } from "@/components/pi-hub/section-detail"
import { HistoryDialog } from "@/components/pi-hub/history-dialog"
import { MembershipDialog } from "@/components/pi-hub/membership-dialog"
import { MembersDialog } from "@/components/pi-hub/members-dialog"
import { ImageLightbox } from "@/components/profile/image-lightbox"
import { BOARD_IMAGE_URL, MEMBERS_VALUE } from "@/lib/members-data"
import { HISTORY_VALUE } from "@/lib/history-content"
import { MEMBERSHIP_VALUE } from "@/lib/membership-content"
import { LanguageSwitcher } from "@/components/i18n/language-switcher"
import { useI18n } from "@/components/i18n/language-provider"

type HubTab = "tools" | "knowledge"

const HUB_TABS: { id: HubTab; labelKey: string }[] = [
  { id: "tools", labelKey: "tab.general" },
  { id: "knowledge", labelKey: "tab.knowledge" },
]

function GoldArrow() {
  return (
    <div className="flex justify-center" aria-hidden="true">
      <ArrowDown className="w-6 h-6 text-[#FFD700]" strokeWidth={2.5} />
    </div>
  )
}

export function PiHubHome() {
  const { t } = useI18n()
  const [hubTab, setHubTab] = useState<HubTab>("tools")
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [membershipOpen, setMembershipOpen] = useState(false)
  const [membersOpen, setMembersOpen] = useState(false)
  const [boardOpen, setBoardOpen] = useState(false)

  const handleKnowledgeSelect = (itemId: string) => {
    // The values are sent here; the app has no endpoint for them yet, so they only drive the toast and modal.
    if (itemId === "history") {
      void HISTORY_VALUE
      toast(t("kb.history.toast"))
      setHistoryOpen(true)
    } else if (itemId === "membership") {
      void MEMBERSHIP_VALUE
      toast(t("kb.membership.toast"))
      setMembershipOpen(true)
    } else if (itemId === "members") {
      void MEMBERS_VALUE
      toast(t("kb.members.toast"))
      setMembersOpen(true)
    }
  }

  const selectedIndex = ALL_SECTIONS.findIndex((s) => s.id === selectedId)
  const selectedSection: HomeSection | null = selectedIndex >= 0 ? ALL_SECTIONS[selectedIndex] : null
  const nextSection = selectedIndex >= 0 ? (ALL_SECTIONS[selectedIndex + 1] ?? null) : null

  if (selectedSection) {
    return (
      <div className="w-full max-w-md sm:max-w-lg mx-auto h-[88vh] sm:h-[600px] md:h-[650px] overflow-y-auto scrollbar-thin">
        <SectionDetail
          section={selectedSection}
          nextSection={nextSection}
          onBack={() => setSelectedId(null)}
          onNext={() => setSelectedId(nextSection ? nextSection.id : null)}
        />
      </div>
    )
  }

  return (
    <div className="w-full max-w-md sm:max-w-lg mx-auto h-[88vh] sm:h-[600px] md:h-[650px] overflow-y-auto scrollbar-thin">
      <div className="space-y-5 sm:space-y-6 pb-6 px-0.5">
        {/* Header */}
        <header className="flex items-start gap-3 pt-1">
          <span className="flex items-center justify-center w-11 h-11 rounded-xl gradient-primary shrink-0 glow-shadow animate-float-y">
            <Star className="w-5 h-5 text-[#FFD700]" fill="#FFD700" strokeWidth={1.5} />
          </span>
          <h1 className="flex-1 min-w-0 text-base sm:text-lg font-bold text-white on-dark-text leading-snug font-heading text-balance pt-1.5">
            {APP_CONFIG.NAME}
          </h1>
          <LanguageSwitcher />
        </header>

        {/* Segmented Tabs */}
        <div
          className="grid grid-cols-2 gap-1 p-1 rounded-2xl glass-dark"
          role="tablist"
          aria-label={t("tab.group")}
        >
          {HUB_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={hubTab === tab.id}
              onClick={() => setHubTab(tab.id)}
              className={`flex items-center justify-center py-2 px-2 rounded-xl text-base font-bold leading-tight text-center text-balance transition-all duration-200 min-h-[44px] ${
                hubTab === tab.id
                  ? "gradient-accent text-[#1E0A3C] shadow-md"
                  : "text-white on-dark-text active:scale-95"
              }`}
            >
              {t(tab.labelKey)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {hubTab === "tools" ? (
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-2 auto-rows-fr gap-3">
              {GENERAL_SECTIONS.map((section) => {
                const Icon = section.icon
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => setSelectedId(section.id)}
                    className="hub-card hub-card-stack min-w-0 gap-2.5"
                  >
                    <span className="hub-card-icon">
                      <Icon className="w-5 h-5" strokeWidth={2} />
                    </span>
                    <span className="card-title w-full min-w-0 text-pretty">{t(`sec.${section.id}.title`)}</span>
                    <span className="card-body w-full min-w-0 text-pretty">{t(`sec.${section.id}.sub`)}</span>
                  </button>
                )
              })}
            </div>

            {STRATEGIC_SECTIONS.map((section) => {
              const Icon = section.icon
              return (
                <div key={section.id} className="flex flex-col gap-3">
                  <GoldArrow />
                  <button
                    type="button"
                    onClick={() => setSelectedId(section.id)}
                    className="hub-card"
                  >
                    <span className="hub-card-icon">
                      <Icon className="w-5 h-5" strokeWidth={2} />
                    </span>
                    <span className="flex-1 min-w-0 card-title text-pretty">{t(`sec.${section.id}.title`)}</span>
                    <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 rtl:rotate-180" />
                  </button>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {KNOWLEDGE_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleKnowledgeSelect(item.id)}
                  className="hub-card"
                >
                  <span className="hub-card-icon">
                    <Icon className="w-5 h-5" strokeWidth={2} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block card-title text-pretty">{t(`kb.${item.id}.title`)}</span>
                    <span className="block card-body text-pretty">{t(`kb.${item.id}.sub`)}</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 rtl:rotate-180" />
                </button>
              )
            })}
          </div>
        )}

        <LineGroupCard />

        <VolunteerVideos />

        <HistoryDialog open={historyOpen} onOpenChange={setHistoryOpen} />
        <MembershipDialog open={membershipOpen} onOpenChange={setMembershipOpen} />
        <MembersDialog open={membersOpen} onOpenChange={setMembersOpen} />
        {boardOpen && (
          <ImageLightbox
            images={[{ id: "board", src: BOARD_IMAGE_URL, caption: "ทำเนียบคณะกรรมการสมาคมฯ" }]}
            index={0}
            onIndexChange={() => {}}
            onClose={() => setBoardOpen(false)}
          />
        )}

        {/* Mission Banner */}
        <div className="relative overflow-hidden rounded-2xl gradient-primary p-5 glow-shadow">
          <div className="pointer-events-none absolute -top-10 -end-10 w-36 h-36 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex items-start gap-3">
            <span className="flex items-center justify-center w-10 h-10 rounded-xl glass-dark shrink-0">
              <Heart className="w-5 h-5 text-[#FFD700]" strokeWidth={2} />
            </span>
            <div className="flex-1 min-w-0 space-y-3">
              <p className="text-base font-bold text-white on-dark-text leading-relaxed text-pretty">
                {t("vol.text")}
              </p>
              <button
                type="button"
                onClick={() => setBoardOpen(true)}
                className="shimmer-btn flex w-full items-center justify-center gap-1.5 px-5 py-3 rounded-[14px] text-[#1E0A3C] font-extrabold text-[1.0625rem] text-center gradient-amber-cta hover:brightness-105 active:scale-[0.97] transition-all glow-shadow-gold min-h-[52px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70"
              >
                {t("vol.cta")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
