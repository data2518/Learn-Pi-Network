import { useEffect, useState } from "react"

export function usePiUsername(isAuthenticated: boolean): string | null {
  const [username, setUsername] = useState<string | null>(null)

  useEffect(() => {
    if (!isAuthenticated) return
    if (typeof window === "undefined" || typeof window.Pi?.authenticate !== "function") return

    let cancelled = false

    window.Pi.authenticate(["username"])
      .then((result) => {
        if (!cancelled && result?.user?.username) setUsername(result.user.username)
      })
      .catch(() => {})

    return () => {
      cancelled = true
    }
  }, [isAuthenticated])

  return username
}
