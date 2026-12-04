import { useEffect, useState } from "react"

/** Returns true if authentication has not finished within `ms` milliseconds. */
export function useAuthTimeout(isAuthenticated: boolean, ms = 8000): boolean {
  const [timedOut, setTimedOut] = useState(false)

  useEffect(() => {
    if (isAuthenticated) {
      setTimedOut(false)
      return
    }
    const timer = setTimeout(() => setTimedOut(true), ms)
    return () => clearTimeout(timer)
  }, [isAuthenticated, ms])

  return timedOut
}
