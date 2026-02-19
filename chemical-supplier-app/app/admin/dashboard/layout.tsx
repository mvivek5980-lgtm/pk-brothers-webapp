"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  FlaskConical,
  Package,
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  X,
  LayoutDashboard,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"

const sidebarLinks = [
  { label: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Products", href: "/admin/dashboard/products", icon: Package },
  { label: "Inquiries", href: "/admin/dashboard/inquiries", icon: MessageSquare },
  { label: "Settings", href: "/admin/dashboard/settings", icon: Settings },
]

function SidebarNav({ onLinkClick }: { onLinkClick?: () => void }) {
  const pathname = usePathname()
  const router = useRouter()

  return (
    <nav className="flex flex-1 flex-col gap-1">
      {sidebarLinks.map((link) => {
        const isActive = pathname === link.href
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onLinkClick}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            }`}
          >
            <link.icon className="size-4" />
            {link.label}
          </Link>
        )
      })}

      <div className="mt-auto pt-4">
        <button
          onClick={() => {
            onLinkClick?.()
            router.push("/admin/login")
          }}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="size-4" />
          Logout
        </button>
      </div>
    </nav>
  )
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r bg-card p-4 md:flex">
        <div className="mb-6 flex items-center gap-2.5 px-3">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary">
            <FlaskConical className="size-4 text-primary-foreground" />
          </span>
          <span className="text-sm font-bold tracking-tight text-foreground">XYZXYZ Admin</span>
        </div>
        <SidebarNav />
      </aside>

      {/* Main content area */}
      <div className="flex flex-1 flex-col">
        {/* Mobile top bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-card px-4 md:hidden">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary">
              <FlaskConical className="size-4 text-primary-foreground" />
            </span>
            <span className="text-sm font-bold text-foreground">XYZXYZ Admin</span>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu className="size-5" />
          </Button>
        </header>

        {/* Mobile Sidebar Drawer */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetContent side="left" className="w-64 p-4">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                <FlaskConical className="size-5 text-primary" />
                XYZXYZ Admin
              </SheetTitle>
            </SheetHeader>
            <div className="flex flex-1 flex-col pt-4">
              <SidebarNav onLinkClick={() => setMobileOpen(false)} />
            </div>
          </SheetContent>
        </Sheet>

        {/* Page content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
