import { Navbar } from "@/components/public/navbar"
import { HeroSection } from "@/components/public/hero-section"
import { ProductsSection } from "@/components/public/products-section"
import { AboutSection } from "@/components/public/about-section"
import { RegionsSection } from "@/components/public/regions-section"
import { ContactSection } from "@/components/public/contact-section"
import { Footer } from "@/components/public/footer"
import { WhatsAppFab } from "@/components/public/whatsapp-fab"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ProductsSection />
      <AboutSection />
      <RegionsSection />
      <ContactSection />
      <Footer />
      <WhatsAppFab />
    </main>
  )
}
