"use client"

import { useState } from "react"
import { Send, Phone, Mail, MapPin, MessageCircle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { companyInfo, products } from "@/lib/dummy-data"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1000)
  }

  return (
    <section id="contact" className="bg-card px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <span className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-primary">
            <Send className="size-4" />
            Get in Touch
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Request a Quote
          </h2>
          <p className="mx-auto mt-2 text-sm font-medium text-primary">
            Serving Power Plants & Industrial Contractors Since 2004
          </p>
          <p className="mx-auto mt-3 max-w-lg text-pretty text-muted-foreground">
            Tell us what you need and we will get back to you with the best pricing and delivery terms.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="flex flex-col items-center rounded-xl border border-primary/20 bg-primary/5 p-10 text-center">
                <span className="mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10">
                  <Send className="size-6 text-primary" />
                </span>
                <h3 className="text-xl font-semibold text-foreground">Inquiry Submitted!</h3>
                <p className="mt-2 max-w-sm text-muted-foreground">
                  Thank you for reaching out. Our team will review your inquiry and get back to you within 24 hours.
                </p>
                <Button variant="outline" className="mt-6" onClick={() => setSubmitted(false)}>
                  Send Another Inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-sm font-medium text-foreground">
                      Full Name <span className="text-destructive">*</span>
                    </label>
                    <Input id="name" placeholder="Your full name" required />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">
                      Email <span className="text-destructive">*</span>
                    </label>
                    <Input id="email" type="email" placeholder="you@company.com" required />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-sm font-medium text-foreground">
                      Phone Number
                    </label>
                    <Input id="phone" type="tel" placeholder="+91 98765 43210" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="company" className="text-sm font-medium text-foreground">
                      Company Name
                    </label>
                    <Input id="company" placeholder="Your company" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="product" className="text-sm font-medium text-foreground">
                    Product of Interest
                  </label>
                  <Select>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a product (optional)" />
                    </SelectTrigger>
                    <SelectContent>
                      {products
                        .filter((p) => p.isActive)
                        .map((product) => (
                          <SelectItem key={product.id} value={product.id}>
                            {product.name}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">
                    Message <span className="text-destructive">*</span>
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Please mention required quantity and application details."
                    rows={5}
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full text-base sm:w-auto" disabled={loading}>
                  {loading ? (
                    <>
                      <span className="size-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="size-4" />
                      Submit Inquiry
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>

          {/* Contact Info Sidebar */}
          <div className="flex flex-col gap-5 lg:col-span-2">
            <div className="rounded-xl border bg-background p-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">Contact Information</h3>
              <div className="flex flex-col gap-4">
                <a
                  href={`tel:${companyInfo.phone}`}
                  className="flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-secondary"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Phone className="size-4 text-primary" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Phone</p>
                    <p className="mt-0.5 text-sm font-medium text-foreground">{companyInfo.phone}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${companyInfo.email}`}
                  className="flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-secondary"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Mail className="size-4 text-primary" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Email</p>
                    <p className="mt-0.5 text-sm font-medium text-foreground">{companyInfo.email}</p>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${companyInfo.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-secondary"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                    <MessageCircle className="size-4 text-accent" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">WhatsApp</p>
                    <p className="mt-0.5 text-sm font-medium text-foreground">{companyInfo.whatsappNumber}</p>
                  </div>
                </a>

                <div className="flex items-start gap-3 p-2">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <MapPin className="size-4 text-primary" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Address</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-foreground">
                      {companyInfo.address}, {companyInfo.city}, {companyInfo.state} - {companyInfo.pincode}
                    </p>
                  </div>
                </div>
              </div>

              {/* GSTIN */}
              <div className="mt-4 rounded-lg border border-dashed px-4 py-3">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">GSTIN</p>
                <p className="mt-0.5 text-sm font-mono font-medium text-foreground">{companyInfo.gstin}</p>
              </div>
            </div>

            <div className="rounded-xl border bg-primary/5 p-6">
              <p className="text-sm font-medium text-foreground">Prefer WhatsApp?</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Send us a message directly on WhatsApp for quick responses during business hours.
              </p>
              <Button variant="outline" size="sm" className="mt-3" asChild>
                <a
                  href={`https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent("Hello, I would like a quote for industrial chemicals.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="size-4" />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
