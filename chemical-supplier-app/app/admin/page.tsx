"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { FlaskConical } from "lucide-react"

/**
 * /admin entry point.
 * In production, this checks if an admin exists and redirects accordingly.
 * For now, with dummy data, we simulate: admin already exists → go to login.
 * Toggle `adminExists` to false to see the signup flow.
 */
export default function AdminEntryPage() {
  const router = useRouter()
  const [checking, setChecking] = useState(true)

  // Simulated check — replace with real API call later
  const adminExists = true

  useEffect(() => {
    const timer = setTimeout(() => {
      if (adminExists) {
        router.replace("/admin/login")
      } else {
        router.replace("/admin/signup")
      }
      setChecking(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [adminExists, router])

  if (!checking) return null

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
      <span className="flex size-12 items-center justify-center rounded-xl bg-primary">
        <FlaskConical className="size-6 text-primary-foreground" />
      </span>
      <p className="text-sm text-muted-foreground">Checking admin status...</p>
      <span className="size-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  )
}
