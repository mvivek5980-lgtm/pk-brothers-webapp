import { MapPin } from "lucide-react"
import { companyInfo } from "@/lib/dummy-data"

export function RegionsSection() {
  return (
    <section id="regions" className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <span className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-primary">
            <MapPin className="size-4" />
            Coverage
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Regions We Serve
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-pretty text-muted-foreground">
            We deliver across major industrial hubs and states in India with reliable logistics partners.
          </p>
        </div>

        {/* Regions Grid */}
        <div className="mx-auto grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {companyInfo.servedRegions.map((region) => (
            <div
              key={region}
              className="flex items-center gap-2.5 rounded-xl border bg-card px-4 py-3.5 transition-colors hover:border-primary/30 hover:bg-primary/5"
            >
              <MapPin className="size-4 shrink-0 text-primary" />
              <span className="text-sm font-medium text-foreground">{region}</span>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="mt-8 text-center text-sm text-muted-foreground">
          {"Don't see your region? Contact us — we can arrange delivery to most locations in India."}
        </p>
      </div>
    </section>
  )
}
