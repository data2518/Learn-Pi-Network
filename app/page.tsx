"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Send,
  User,
  Bot,
  Sparkles,
  AlertTriangle,
  RotateCw,
  Home,
  MessageCircle,
  History,
  Inbox,
  Trash2,
  MessageSquarePlus,
  Target,
  Sprout,
  ShieldCheck,
  Eye,
} from "lucide-react"
import { useChatbot } from "@/hooks/use-chatbot"
import { useScrollToBottom } from "@/hooks/use-scroll-to-bottom"
import { APP_CONFIG, COLORS } from "@/lib/app-config"
import { PiHubHome } from "@/components/pi-hub/home-dashboard"
import { ActivityCarousel } from "@/components/profile/activity-carousel"
import { ActivityVideo } from "@/components/profile/activity-video"
import { LanguageSwitcher } from "@/components/i18n/language-switcher"
import { useI18n } from "@/components/i18n/language-provider"
import { usePiUsername } from "@/hooks/use-pi-username"
import { useAuthTimeout } from "@/hooks/use-auth-timeout"
import { useDebugLog } from "@/hooks/use-debug-log"
import { toast } from "sonner"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

type NavTab = "home" | "chat" | "history" | "profile"

const NAV_ITEMS: { id: NavTab; labelKey: string; icon: typeof Home }[] = [
  { id: "home", labelKey: "nav.home", icon: Home },
  { id: "chat", labelKey: "nav.chat", icon: MessageCircle },
  { id: "history", labelKey: "nav.history", icon: History },
  { id: "profile", labelKey: "nav.profile", icon: User },
]

const QUICK_REPLIES = [
  { key: "chat.chip.objectives", icon: Target },
  { key: "chat.chip.organic", icon: Sprout },
  { key: "chat.chip.security", icon: ShieldCheck },
] as const

function formatTimestamp(date: Date, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date))
}

function ClearHistoryButton({ disabled, onConfirm }: { disabled: boolean; onConfirm: () => void }) {
  const { t } = useI18n()
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <button
          type="button"
          disabled={disabled}
          className="inline-flex items-center gap-1.5 min-h- px-4 rounded-full text-sm font-semibold text-[#6A0DAD] border border-purple-200 bg-white hover:bg-purple-50 active:scale-95 transition-all disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B4DDB]"
        >
          <Trash2 className="w-4 h-4" />
          {t("history.clear")}
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("history.clear.title")}</AlertDialogTitle>
          <AlertDialogDescription>{t("history.clear.desc")}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t("history.clear.cancel")}</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>{t("history.clear.confirm")}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

function BottomNav({ active, onChange }: { active: NavTab; onChange: (tab: NavTab) => void }) {
  const { t } = useI18n()
  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-40 glass-effect border-t border-white/50 shadow-[0_-8px_30px_-10px_rgba(74,8,107,0.3)]"
      style={{ paddingBottom: "max(env(safe-area-inset-bottom), 0px)" }}
      role="tablist"
      aria-label={t("nav.menu")}
    >
      <div className="max-w-md sm:max-w-lg mx-auto grid grid-cols-4">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(item.id)}
              className="relative flex flex-col items-center justify-center gap-1 py-2 px-0.5 min-h- min-w-0 transition-all active:scale-95 duration-200"
            >
              <span
                className={`absolute top-0 h-0.5 w-8 rounded-full transition-all duration-300 ${
                  isActive ? "opacity-100 gradient-accent" : "opacity-0"
                }`}
              />
              <span
                className={`flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-300 ${
                  isActive ? "gradient-primary text-white shadow-[0_4px_14px_-2px_rgba(106,13,173,0.55)] scale-105" : "text-[#6C6C7A]"
                }`}
              >
                <Icon size={20} strokeWidth={isActive ? 2.4 : 2} />
              </span>
              <span
                className={`max-w-full text-center text- leading-tight font-medium [overflow-wrap:anywhere] transition-colors duration-200 ${
                  isActive ? "text-[#6A0DAD] font-semibold" : "text-[#6C6C7A]"
                }`}
              >
                {t(item.labelKey)}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

function ParticleField() {
  const particles = [
    { top: "12%", left: "18%", size: 6, dx: 24, dy: -30, duration: "7s", delay: "0s" },
    { top: "25%", left: "78%", size: 4, dx: -18, dy: 26, duration: "9s", delay: "0.6s" },
    { top: "55%", left: "10%", size: 5, dx: 20, dy: 18, duration: "8s", delay: "1.2s" },
    { top: "68%", left: "85%", size: 7, dx: -22, dy: -20, duration: "10s", delay: "0.3s" },
    { top: "40%", left: "50%", size: 3, dx: 14, dy: -24, duration: "6.5s", delay: "1.8s" },
    { top: "80%", left: "35%", size: 5, dx: -16, dy: 22, duration: "8.5s", delay: "0.9s" },
    { top: "8%", left: "55%", size: 4, dx: 18, dy: 20, duration: "7.5s", delay: "1.4s" },
  ]
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p, i) => (
        <span
          key={i}
          className="particle"
          style={
            {
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.duration,
              animationDelay: p.delay,
              "--dx": `${p.dx}px`,
              "--dy": `${p.dy}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}

export default function ChatBot() {
  const {
    messages,
    input,
    isLoading,
    isAuthenticated,
    authMessage,
    error,
    sendMessage,
    clearHistory,
    handleKeyPress,
    handleInputChange,
  } = useChatbot()

  // === FIX: โหมดผู้เยี่ยมชม กันค้างหน้า Auth ===
  const [isGuest, setIsGuest] = useState(false)
  const [isPiBrowser, setIsPiBrowser] = useState(true)

  useEffect(() => {
    if (typeof window === "undefined") return
    // ถ้าเคยเข้าแบบ Guest แล้ว จำไว้
    if (localStorage.getItem("pi_guest") === "1") setIsGuest(true)
    // ถ้ามี ?guest=1 ในลิงก์ ให้เข้าแบบ Guest ทันที
    if (window.location.search.includes("guest=1")) {
      localStorage.setItem("pi_guest", "1")
      setIsGuest(true)
    }
    // เช็คว่าเปิดใน Pi Browser ไหม ถ้าไม่ใช่ window.Pi จะไม่มี
    // @ts-ignore
    setIsPiBrowser(typeof window.Pi !== "undefined")
  }, [])

  const enterAsGuest = () => {
    try { localStorage.setItem("pi_guest", "1") } catch {}
    setIsGuest(true)
  }

  const exitGuestAndLoginPi = () => {
    try { localStorage.removeItem("pi_guest") } catch {}
    setIsGuest(false)
    window.location.reload()
  }

  // ถ้าเป็น Guest ให้ถือว่า Auth ผ่านแล้ว จะได้ไม่ค้างหน้าแรก
  const isAuthenticatedEffective = isAuthenticated || isGuest

  const { bottomRef } = useScrollToBottom([messages])
  const { t, locale } = useI18n()
  const piUsername = usePiUsername(isAuthenticated)
  const timedOut = useAuthTimeout(isAuthenticatedEffective, 10000)
  const debugLines = useDebugLog()
  const [activeTab, setActiveTab] = useState<NavTab>("home")
  const [inputFocused, setInputFocused] = useState(false)
  const showChat = activeTab === "chat"
  const navHidden = showChat && inputFocused
  const historyMessages = messages.filter((m) => m.id !== "thinking" && m.id !== "1")

  const handleClearHistory = () => {
    clearHistory()
    toast.success(t("history.cleared"))
  }

  const handleNewChat = () => {
    clearHistory()
    toast.success(t("chat.new.toast"))
  }

  const startTopic = (key: string) => {
    setActiveTab("chat")
    sendMessage(t(key))
  }

  if (!isAuthenticatedEffective) {
    return (
      <div className="fixed inset-0 gradient-app-bg z-50 flex flex-col items-center justify-center px-6 overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[#FFD700]/10 blur-3xl" />
        <ParticleField />

        <div className="relative text-center space-y-7 max-w-sm w-full">
          <div className="gradient-border inline-block animate-float-y">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded- glass-dark">
              <Sparkles className="w-9 h-9 text-[#FFD700]" />
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold shimmer-text leading-snug font-heading text-balance">
            {APP_CONFIG.NAME}
          </h1>

          {!error && !timedOut ? (
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFD700] dot-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFD700] dot-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFD700] dot-bounce" style={{ animationDelay: "300ms" }} />
              </div>
              <p className="text-sm sm:text-base text-purple-100/90 font-medium">{authMessage}</p>
              {/* ปุ่มทางออก ตั้งแต่ตอนกำลังโหลด จะได้ไม่ต้องรอ 10 วิ */}
              <button
                onClick={enterAsGuest}
                className="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#6A0DAD] font-bold min-h- hover:brightness-105 active:scale-95 transition-all"
              >
                <Eye className="w-4 h-4" />
                เข้าดูแบบผู้เยี่ยมชม
              </button>
              {!isPiBrowser && (
                <p className="text-xs text-purple-200/80">คุณกำลังเปิดบนเบราว์เซอร์ทั่วไป ถ้าจะล็อกอินด้วย Pi ให้เปิดผ่าน Pi Browser</p>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 glass-dark rounded- p-5">
              <AlertTriangle className="w-7 h-7 text-red-300" />
              <p className="text-sm sm:text-base text-red-100 font-medium leading-relaxed">
                {error ? authMessage : "ไม่สามารถเชื่อมต่อ Pi Network ได้ กรุณาเปิดแอปนี้ผ่าน Pi Browser"}
              </p>
              {!error && (
                <p className="text-xs text-purple-200/80 leading-relaxed break-all">
                  ขั้นตอนล่าสุด: {authMessage}
                  <br />
                  {typeof window !== "undefined" ? window.location.host : ""}
                </p>
              )}
              {debugLines.length > 0 && (
                <div className="w-full text-left text- text-purple-200/80 font-mono leading-relaxed break-all">
                  {debugLines.map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                </div>
              )}
              <button
                className="shimmer-btn mt-1 w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-[#2D2D3A] font-bold gradient-accent hover:brightness-105 active:scale-95 transition-all glow-shadow-gold min-h-"
                onClick={() => window.location.reload()}
              >
                <RotateCw className="w-4 h-4" />
                {t("common.retry")}
              </button>
              <button
                onClick={enterAsGuest}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-[#6A0DAD] font-bold min-h- hover:brightness-105 active:scale-95 transition-all"
              >
                <Eye className="w-4 h-4" />
                เข้าดูแบบผู้เยี่ยมชม (ไม่ต้องล็อกอิน)
              </button>
              <button
                onClick={() => {
                  const url = window.location.href
                  window.location.href = `https://minepi.com/app/${encodeURIComponent(url)}`
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/30 text-white font-bold min-h- active:scale-95 transition-all"
              >
                เปิดใน Pi Browser
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-dvh gradient-app-bg">
      <div
        className="flex-1 flex items-center justify-center p-3 sm:p-4 sm:py-8"
        style={{
          paddingBottom: navHidden
            ? "0.75rem"
            : "max(5.5rem, calc(5.5rem + env(safe-area-inset-bottom)))",
        }}
      >
        {activeTab === "home" && <PiHubHome />}

        {showChat && (
          <div className="gradient-border w-full max-w-md sm:max-w-lg h- sm:h- md:h-">
          <Card className="w-full h-full flex flex-col border-0 rounded-[18.5px] overflow-hidden glow-shadow shadow-2xl">
            <CardHeader className="text-white py-5 sm:py-6 px-5 sm:px-6 gradient-primary relative overflow-hidden shrink-0">
              <div className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute top-3 end-3 z-10">
                <LanguageSwitcher />
              </div>
              <button
                type="button"
                onClick={handleNewChat}
                disabled={isLoading || historyMessages.length === 0}
                aria-label={t("chat.new")}
                className="absolute top-3 start-3 z-10 flex h-11 items-center gap-1.5 rounded-full glass-dark px-3.5 text-sm font-bold text-white on-dark-text active:scale-95 transition-all disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
              >
                <MessageSquarePlus className="h-4 w-4 text-[#FFD700]" aria-hidden="true" />
                {t("chat.new")}
              </button>
              <CardTitle className="text-center relative px-9 pt-12">
                <div className="flex items-center justify-center gap-2 mb-2.5">
                  <span className="flex items-center justify-center w-9 h-9 rounded-xl glass-dark animate-float-y">
                    <Sparkles className="w-5 h-5 text-[#FFD700]" />
                  </span>
                  <span className="text-lg sm:text-xl font-bold leading-tight font-heading text-balance">
                    {APP_CONFIG.NAME}
                  </span>
                </div>
                {isGuest && (
                  <div className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFD700]/25 border border-[#FFD700] text-xs font-bold text-white">
                    โหมดผู้เยี่ยมชม • <button onClick={exitGuestAndLoginPi} className="underline">ล็อกอินด้วย Pi</button>
                  </div>
                )}
                {t("app.slogan") && (
                  <div className="text-xs sm:text-sm text-purple-100/90 leading-relaxed font-medium whitespace-pre-line text-pretty">
                    {t("app.slogan")}
                  </div>
                )}
              </CardTitle>
            </CardHeader>

            <CardContent className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 sm:space-y-5 bg-[#F7F4FC] scrollbar-thin">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-2.5 sm:gap-3 items-end animate-fade-in-up ${
                    message.sender === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  <div
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex flex-shrink-0 items-center justify-center text-white shadow-md ${
                      message.sender === "user" ? "bg-gradient-to-br from-slate-400 to-slate-600" : "gradient-primary"
                    }`}
                  >
                    {message.sender === "user" ? (
                      <User size={16} className="sm:w- sm:h-" />
                    ) : (
                      <Bot size={16} className="sm:w- sm:h-" />
                    )}
                  </div>
                  <div
                    className={`max-w-[78%] sm:max-w-[72%] px-4 py-3 rounded-2xl shadow-sm transition-all ${
                      message.sender === "user"
                        ? "text-white font-medium gradient-primary rounded-br-md"
                        : message.id === "thinking"
                          ? "glass-effect text-muted-foreground italic rounded-bl-md flex items-center gap-2"
                          : "bg-white border border-purple-100/70 text-foreground rounded-bl-md"
                    }`}
                  >
                    {message.id === "thinking" && (
                      <span className="flex items-center gap-1 shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9B4DDB] dot-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9B4DDB] dot-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9B4DDB] dot-bounce" style={{ animationDelay: "300ms" }} />
                      </span>
                    )}
                    <div className="whitespace-pre-wrap text-base leading-relaxed">
                      {message.id === "1" ? t("chat.welcome") : message.text}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </CardContent>

            <CardFooter className="flex-col items-stretch px-3 sm:px-4 py-3 sm:py-3.5 border-t border-purple-100 gap-2.5 bg-white shrink-0">
              <div className="flex gap-3 overflow-x-auto -mx-1 px-1 py-1" role="group" aria-label={t("chat.chips.label")}>
                {QUICK_REPLIES.map(({ key, icon: ChipIcon }) => (
                  <button
                    key={key}
                    type="button"
                    disabled={isLoading}
                    onClick={() => sendMessage(t(key))}
                    className="inline-flex shrink-0 items-center gap-2 min-h-11 px-4 rounded-full text-[0.9375rem] font-semibold text-[#4A086B] bg-purple-50 border border-purple-200 hover:bg-[#FFD700]/25 hover:border-[#FFD700] active:scale-95 transition-all disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B4DDB]"
                  >
                    <ChipIcon className="h-4 w-4 text-[#6A0DAD]" aria-hidden="true" />
                    {t(key)}
                  </button>
                ))}
              </div>
              <div className="flex w-full gap-2 sm:gap-2.5">
                <Input
                  value={input}
                  onChange={handleInputChange}
                  onKeyPress={handleKeyPress}
                  onFocus={() => setInputFocused(true)}
                  onBlur={() => setInputFocused(false)}
                  placeholder={t("chat.placeholder")}
                  disabled={isLoading}
                  className="flex-1 border-2 border-purple-100 text-base h-12 px-4 rounded-xl bg-muted/60 focus-visible:border-[#9B4DDB] focus-visible:ring-2 focus-visible:ring-[#9B4DDB]/30 transition-colors font-medium disabled:opacity-60"
                />
                <Button
                  onClick={() => sendMessage()}
                  disabled={isLoading || !input.trim()}
                  className="shimmer-btn shrink-0 h-12 w-12 rounded-xl gradient-primary text-white font-bold glow-shadow transition-all hover:brightness-110 active:scale-90 disabled:opacity-40 disabled:grayscale disabled:shadow-none"
                  size="icon"
                  aria-label={t("chat.send")}
                >
                  <Send size={20} className="sm:w- sm:h- rtl:-scale-x-100" />
                </Button>
              </div>
            </CardFooter>
          </Card>
          </div>
        )}

        {activeTab === "history" && (
          <div className="gradient-border w-full max-w-md sm:max-w-lg h- sm:h- md:h-">
          <Card className="w-full h-full flex flex-col border-0 rounded-[18.5px] overflow-hidden glow-shadow shadow-2xl">
            <CardHeader className="text-white py-5 sm:py-6 px-5 sm:px-6 gradient-primary relative overflow-hidden shrink-0">
              <div className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute top-3 end-3 z-10">
                <LanguageSwitcher />
              </div>
              <CardTitle className="flex items-center justify-center gap-2 relative px-9">
                <span className="flex items-center justify-center w-9 h-9 rounded-xl glass-dark shrink-0">
                  <History className="w-5 h-5 text-[#FFD700]" />
                </span>
                <span className="text-lg sm:text-xl font-bold leading-tight font-heading">{t("history.title")}</span>
              </CardTitle>
            </CardHeader>
            <div className="flex items-center justify-end px-4 py-1.5 bg-white border-b border-purple-100 shrink-0">
              <ClearHistoryButton disabled={isLoading || historyMessages.length === 0} onConfirm={handleClearHistory} />
            </div>
            <CardContent className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 bg-gradient-to-b from-[hsl(var(--muted))] to-white scrollbar-thin">
              {historyMessages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-6">
                  <div className="flex items-center justify-center w-16 h-16 rounded-2xl neumorphic animate-float-y">
                    <Inbox className="w-7 h-7 text-[#9B4DDB]" />
                  </div>
                  <p className="text-base text-[#2D1B4E] font-semibold">{t("history.empty")}</p>
                  <p className="text-sm text-muted-foreground">{t("history.suggest")}</p>
                  <div className="flex w-full flex-col gap-2.5 pt-1">
                    {QUICK_REPLIES.map(({ key, icon: TopicIcon }) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => startTopic(key)}
                        className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-purple-100 bg-white px-4 text-start text-base font-semibold text-[#1E0A3C] shadow-sm active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B4DDB]"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1E0A3C] text-[#FFD700]">
                          <TopicIcon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        {t(key)}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                historyMessages
                  .map((message) => (
                    <div
                      key={message.id}
                      className="flex items-start gap-3 bg-white border border-purple-100/70 rounded-xl px-4 py-3 shadow-sm animate-fade-in-up"
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex flex-shrink-0 items-center justify-center text-white shadow-md ${
                          message.sender === "user"
                            ? "bg-gradient-to-br from-slate-400 to-slate-600"
                            : "gradient-primary"
                        }`}
                      >
                        {message.sender === "user" ? <User size={14} /> : <Bot size={14} />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-0.5">
                          <span className="text-xs font-semibold text-[#6A0DAD]">
                            {message.sender === "user" ? t("history.you") : t("history.ai")}
                          </span>
                          <time
                            dateTime={new Date(message.timestamp).toISOString()}
                            className="text-xs text-muted-foreground shrink-0 tabular-nums"
                          >
                            {formatTimestamp(message.timestamp, locale)}
                          </time>
                        </div>
                        <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap break-words">
                          {message.text}
                        </p>
                      </div>
                    </div>
                  ))
              )}
            </CardContent>
          </Card>
          </div>
        )}

        {activeTab === "profile" && (
          <div className="gradient-border w-full max-w-md sm:max-w-lg h- sm:h- md:h-">
          <Card className="w-full h-full flex flex-col border-0 rounded-[18.5px] overflow-hidden glow-shadow shadow-2xl">
            <CardHeader className="text-white py-5 sm:py-6 px-5 sm:px-6 gradient-primary relative overflow-hidden shrink-0">
              <div className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute top-3 end-3 z-10">
                <LanguageSwitcher />
              </div>
              <CardTitle className="flex items-center justify-center gap-2 relative px-9">
                <span className="flex items-center justify-center w-9 h-9 rounded-xl glass-dark shrink-0">
                  <User className="w-5 h-5 text-[#FFD700]" />
                </span>
                <span className="text-lg sm:text-xl font-bold leading-tight font-heading">{t("profile.title")}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-5 sm:p-6 bg-gradient-to-b from-[hsl(var(--muted))] to-white scrollbar-thin">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="gradient-border animate-float-y">
                  <div className="flex items-center justify-center w-20 h-20 rounded-[18.5px] gradient-primary glow-shadow">
                    <Sparkles className="w-9 h-9 text-[#FFD700]" />
                  </div>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-foreground leading-snug text-balance font-heading">
                  {APP_CONFIG.NAME}
                </h2>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-semibold ${
                      isAuthenticatedEffective ? "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]" : "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))]"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${isAuthenticatedEffective ? "bg-[hsl(var(--success))]" : "bg-[hsl(var(--warning))]"}`}
                    />
                    {isGuest ? "โหมดผู้เยี่ยมชม" : isAuthenticatedEffective ? t("profile.connected") : authMessage}
                  </span>
                  {piUsername && (
                    <span
                      className="inline-flex items-center px-3.5 py-1.5 rounded-full text-sm font-bold text-[#6A0DAD] bg-[#FFD700]/25 border border-[#FFD700]"
                      aria-label={`${t("profile.username")}: ${piUsername}`}
                    >
                      @{piUsername}
                    </span>
                  )}
                </div>
                {isGuest && (
                  <button onClick={exitGuestAndLoginPi} className="text-sm font-bold text-[#6A0DAD] underline">
                    ต้องการล็อกอินด้วยบัญชี Pi กดตรงนี้
                  </button>
                )}
              </div>

              <div className="mt-6 neumorphic rounded-xl p-4">
                <h3 className="text-xs font-semibold text-[#6A0DAD] uppercase tracking-wide mb-2">
                  {t("profile.about")}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line text-pretty">
                  {t("app.slogan")}
                </p>
              </div>

              <ActivityCarousel />

              <ActivityVideo />

              <ActivityVideo
                idSuffix="2"
                url="https://youtu.be/dyDkJq-LYn8"
                videoId="dyDkJq-LYn8"
                heading="วิดีโอกิจกรรมสมาคม2"
                title="วันที่ 27 พฤศจิกายน 69"
              />
            </CardContent>
          </Card>
          </div>
        )}
      </div>

      <BottomNav active={activeTab} onChange={setActiveTab} />
    </div>
  )
}
