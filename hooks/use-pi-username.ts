import { useEffect, useState } from "react"

/**
 * Reads the logged-in Pioneer's username through the Pi SDK.
 * Runs only after the (locked) auth hook has finished logging in, and never calls Pi.init itself.
 * Returns null when the SDK is not present (e.g. inside the App Studio preview) or the request fails.
 */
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
      .catch(() => {
        // Username is optional decoration; the connected badge still shows without it.
      })

    return () => {
      cancelled = true
    }
  }, [isAuthenticated])

  return username
}
