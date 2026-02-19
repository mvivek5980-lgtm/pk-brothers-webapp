import { Award, Users, ShieldCheck, Clock, Zap } from "lucide-react"
import { companyInfo } from "@/lib/dummy-data"

const highlights = [
  {
    icon: Zap,
    title: "Power Plant Expertise",
    description: "Actively associated with Obra, Anpara, and Paricha Thermal Power Plants for chemical supply.",
  },
  {
    icon: Award,
    title: "Quality Assured",
    description: "High-quality industrial chemicals for water treatment, ash handling, and boiler operations.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Since 2004",
    description: "Over two decades of reliable service to power plants and private industrial contractors.",
  },
  {
    icon: Clock,
    title: "Reliable Delivery",
    description: "Consistent supply chain with on-time delivery across UP, MP, Bihar, and Chhattisgarh.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="bg-card px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: text content */}
          <div>
            <span className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-primary">
              About Us
            </span>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {companyInfo.companyName}
            </h2>
            <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
              {companyInfo.aboutText}
            </p>

            {/* Company details */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-lg border bg-background p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Established</p>
                <p className="mt-1 text-xl font-bold text-foreground">{companyInfo.yearEstablished}</p>
              </div>
              <div className="rounded-lg border bg-background p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">GSTIN</p>
                <p className="mt-1 text-sm font-bold text-foreground">{companyInfo.gstin}</p>
              </div>
              <div className="col-span-2 rounded-lg border bg-background p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Location</p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {companyInfo.address}, {companyInfo.city}, {companyInfo.state} - {companyInfo.pincode}
                </p>
              </div>
            </div>
          </div>

          {/* Right: highlights grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-xl border bg-background p-5 transition-colors hover:border-primary/30"
              >
                <span className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/10">
                  <item.icon className="size-5 text-primary" />
                </span>
                <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
