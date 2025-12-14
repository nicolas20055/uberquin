import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { HowItWorks } from "@/components/how-it-works"
import { IntegrationDiagram } from "@/components/integration-diagram"
import { Features } from "@/components/features"
import { Pricing } from "@/components/pricing"
import { DriverSection } from "@/components/driver-section"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Stats />
      <HowItWorks />
      <IntegrationDiagram />
      <Features />
      <Pricing />
      <DriverSection />
      <FAQ />
      <Footer />
    </main>
  )
}
