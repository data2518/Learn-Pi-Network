import { useEffect, useState } from "react"

// TEMPORARY diagnostic: records backend responses and Pi auth errors so they can be shown on screen
// when DevTools is blocked. Delete this file (and its use in app/page.tsx) once the issue is solved.

const MAX_LINES = 6
const lines: string[] = []
const listeners = new Set<() => void>()

function push(line: string) {
  lines.push(line.slice(0, 220))
  while (lines.length > MAX_LINES) lines.shift()
  listeners.forEach((fn) => fn())
}

function describe(value: unknown): string {
  if (value instanceof Error) return value.message
  if (typeof value === "string") return value
  try {
    return JSON.stringify(value)
  } catch {
    return String(value)
  }
}

if (typeof window !== "undefined" && !(window as any).__debugLogPatched) {
  ;(window as any).__debugLogPatched = true

  const originalFetch = window.fetch.bind(window)
  window.fetch = async (...args: Parameters<typeof fetch>) => {
    const input = args[0]
    const url =
      typeof input === "string" ? input : input instanceof URL ? input.href : (input as Request).url
    try {
      const res = await originalFetch(...args)
      if (url.includes("piappengine.com")) {
        let path = url
        try {
          path = new URL(url).pathname
        } catch {}
        let body = ""
        if (!res.ok) {
          try {
            body = (await res.clone().text()).slice(0, 120)
          } catch {}
        }
        push(`${res.status} ${path} ${body}`.trim())
      }
      return res
    } catch (e) {
      if (url.includes("piappengine.com")) push(`fetch failed: ${describe(e)}`)
      throw e
    }
  }

  const originalError = console.error.bind(console)
  console.error = (...args: unknown[]) => {
    const text = args.map(describe).join(" ")
    if (text.includes("Pi Network") || text.includes("Pi SDK")) push(`err: ${text}`)
    originalError(...args)
  }
}

export function useDebugLog(): string[] {
  const [snapshot, setSnapshot] = useState<string[]>([])

  useEffect(() => {
    const update = () => setSnapshot([...lines])
    listeners.add(update)
    update()
    return () => {
      listeners.delete(update)
    }
  }, [])

  return snapshot
}
