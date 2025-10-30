import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Benefits } from "@/components/benefits"
import { PracticeAreas } from "@/components/practice-areas"
import { Process } from "@/components/process"
import { About } from "@/components/about"
import { Testimonials } from "@/components/testimonials"
import { CaseStudies } from "@/components/case-studies"
import { FAQ } from "@/components/faq"
import { LeadMagnet } from "@/components/lead-magnet"
import { ContactForm } from "@/components/contact-form"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Benefits />
      <PracticeAreas />
      <Process />
      <About />
      <Testimonials />
      <CaseStudies />
      <FAQ />
      <LeadMagnet />
      <ContactForm />
      <Footer />
    </main>
  )
}
