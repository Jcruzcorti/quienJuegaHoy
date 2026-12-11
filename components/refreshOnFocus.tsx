"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export function RefreshOnFocus() {
  const router = useRouter()

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") router.refresh()
    }

    // iOS Safari may restore the page from the back/forward cache.
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) router.refresh()
    }

    document.addEventListener("visibilitychange", onVisibilityChange)
    window.addEventListener("pageshow", onPageShow)
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange)
      window.removeEventListener("pageshow", onPageShow)
    }
  }, [router])

  return null
}
