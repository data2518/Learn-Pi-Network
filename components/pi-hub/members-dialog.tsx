"use client"

import { useMemo, useState } from "react"
import { ArrowLeft, Search, Users } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { useI18n } from "@/components/i18n/language-provider"
import { MEMBERS, MEMBERS_TITLE, MEMBER_TYPE_LABEL } from "@/lib/members-data"

type MembersDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MembersDialog({ open, onOpenChange }: MembersDialogProps) {
  const { t } = useI18n()
  const [query, setQuery] = useState("")

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return MEMBERS
    return MEMBERS.filter((m) => m.name.toLowerCase().includes(q) || m.regNo.toLowerCase().includes(q))
  }, [query])

  const handleOpenChange = (next: boolean) => {
    if (!next) setQuery("")
    onOpenChange(next)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-2xl max-h-[88dvh] gap-0 overflow-hidden rounded-3xl border border-[#F39C12]/60 bg-transparent gradient-app-bg p-0 text-white shadow-2xl">
        <div className="flex max-h-[88dvh] flex-col">
          <header className="flex items-start gap-3 px-5 pt-5 pb-3 pe-12">
            <span className="flex items-center justify-center w-11 h-11 rounded-xl gradient-primary shrink-0">
              <Users className="w-5 h-5 text-[#FFD700]" strokeWidth={2} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <DialogTitle className="text-base font-bold leading-snug tracking-normal text-[#FFD54F] on-dark-text font-heading text-balance">
                {MEMBERS_TITLE}
              </DialogTitle>
              <DialogDescription className="mt-1 text-sm text-white/90 on-dark-text">
                {t("kb.members.count", { shown: results.length, total: MEMBERS.length })}
              </DialogDescription>
            </div>
          </header>

          <div className="px-5 pb-3">
            <label htmlFor="member-search" className="sr-only">
              {t("kb.members.searchLabel")}
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4C1D95]"
                aria-hidden="true"
              />
              <input
                id="member-search"
                type="search"
                inputMode="search"
                autoComplete="off"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("kb.members.search")}
                className="min-h-[44px] w-full rounded-xl border border-white/50 bg-white ps-10 pe-3 text-base text-[#1E0A3C] placeholder:text-[#4C1D95]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD54F]"
              />
            </div>
          </div>

          <div className="flex-1 overflow-auto scrollbar-thin px-5 pb-4">
            {results.length === 0 ? (
              <p className="rounded-2xl glass-effect border border-white/50 p-6 text-center card-body text-pretty">
                {MEMBERS.length === 0 ? t("kb.members.empty") : t("kb.members.noResults")}
              </p>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-white/50 bg-white smooth-shadow">
                <table className="w-full min-w-[640px] border-collapse text-start text-sm text-[#1E0A3C]">
                  <thead className="sticky top-0 bg-[#4C1D95] text-[#FFD54F]">
                    <tr>
                      <th scope="col" className="px-3 py-3 text-start font-bold whitespace-nowrap">ลำดับที่</th>
                      <th scope="col" className="px-3 py-3 text-start font-bold">ชื่อ-สกุล</th>
                      <th scope="col" className="px-3 py-3 text-start font-bold whitespace-nowrap">ทะเบียนสมาชิกเลขที่</th>
                      <th scope="col" className="px-3 py-3 text-start font-bold whitespace-nowrap">ค่าธรรมเนียม (60)</th>
                      <th scope="col" className="px-3 py-3 text-start font-bold whitespace-nowrap">ประเภท</th>
                      <th scope="col" className="px-3 py-3 text-start font-bold whitespace-nowrap">วันที่สมัคร</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((m) => (
                      <tr key={`${m.no}-${m.regNo}`} className="border-t border-[#4C1D95]/15 odd:bg-white even:bg-[#F5F0FF]">
                        <td className="px-3 py-2.5 whitespace-nowrap">{m.no}</td>
                        <td className="px-3 py-2.5 font-semibold">{m.name}</td>
                        <td className="px-3 py-2.5 whitespace-nowrap">{m.regNo}</td>
                        <td className="px-3 py-2.5 whitespace-nowrap">{m.fee}</td>
                        <td className="px-3 py-2.5 whitespace-nowrap">{MEMBER_TYPE_LABEL[m.type]}</td>
                        <td className="px-3 py-2.5 whitespace-nowrap">{m.joinedAt}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <footer className="border-t border-white/15 px-5 py-4">
            <button
              type="button"
              onClick={() => handleOpenChange(false)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl glass-dark px-3 text-base font-bold text-white on-dark-text active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD54F]"
            >
              <ArrowLeft className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
              {t("common.backHomeTh")}
            </button>
          </footer>
        </div>
      </DialogContent>
    </Dialog>
  )
}
