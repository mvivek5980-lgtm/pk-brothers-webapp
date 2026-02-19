"use client"

import { ArrowDown, ShieldCheck, Truck, FlaskConical, MessageCircle, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { companyInfo, products } from "@/lib/dummy-data"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-primary px-4 py-20 md:py-28">
      {/* Subtle pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
        <div className="absolute -top-24 -right-24 size-96 rounded-full border-[40px] border-primary-foreground" />
        <div className="absolute -bottom-32 -left-32 size-[500px] rounded-full border-[60px] border-primary-foreground" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm font-medium text-primary-foreground">
            <ShieldCheck className="size-4" />
            Trusted Since {companyInfo.yearEstablished}
          </span>

          {/* Heading */}
          <h1 className="max-w-3xl text-balance text-4xl font-bold leading-tight tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
            {companyInfo.tagline}
          </h1>

          {/* Subheading */}
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/80 md:text-xl">
            Supplying essential industrial chemicals for thermal power plants, water treatment, ash handling systems, and private contractors across UP, MP, Bihar & Chhattisgarh.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              variant="secondary"
              className="text-base font-semibold"
              onClick={() => document.querySelector("#products")?.scrollIntoView({ behavior: "smooth" })}
            >
              Browse Products
              <ArrowDown className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-base font-semibold text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              asChild
            >
              <a
                href={`https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent("Hello, I would like a quote for industrial chemicals.")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="size-4" />
                WhatsApp for Quote
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-base font-semibold text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Send className="size-4" />
              Send Inquiry
            </Button>
          </div>

          {/* Stats strip */}
          <div className="mt-14 grid w-full max-w-2xl grid-cols-3 gap-4 border-t border-primary-foreground/15 pt-8">
            {[
              { icon: FlaskConical, value: `${products.filter((p) => p.isActive).length}+`, label: "Products" },
              { icon: Truck, value: "4", label: "States Served" },
              { icon: ShieldCheck, value: "20+", label: "Years Experience" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1">
                <stat.icon className="mb-1 size-5 text-primary-foreground/60" />
                <span className="text-2xl font-bold text-primary-foreground md:text-3xl">{stat.value}</span>
                <span className="text-xs text-primary-foreground/70 md:text-sm">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
