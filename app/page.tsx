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
  ArrowRight,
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
          className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full text-sm font-semibold text-[#6A0DAD] border border-purple-200 bg-white hover:bg-purple-50 active:scale-95 transition
