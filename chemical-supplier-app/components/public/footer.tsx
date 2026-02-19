import { FlaskConical } from "lucide-react"
import { companyInfo } from "@/lib/dummy-data"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-foreground px-4 py-10 text-background">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-6 text-center">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-background/10">
              <FlaskConical className="size-4 text-background" />
            </span>
            <span className="text-lg font-bold tracking-tight">{companyInfo.companyName}</span>
          </div>

          {/* Info */}
          <div className="flex flex-col gap-1 text-sm text-background/60">
            <p>{companyInfo.address}, {companyInfo.city}, {companyInfo.state} - {companyInfo.pincode}</p>
            <p>GSTIN: {companyInfo.gstin}</p>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            {["Products", "About", "Regions", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-background/60 transition-colors hover:text-background"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-xs text-background/40">
            {currentYear} {companyInfo.companyName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
