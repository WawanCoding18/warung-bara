import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import MenuSection from "@/components/MenuSection"
import AboutSection from "@/components/AboutSection"
import Testimonials from "@/components/Testimonials"
import LocationSection from "@/components/LocationSection"
import Footer from "@/components/Footer"

export default function Page() {
  return (
    <>
      <Navbar />
      <Hero />

      <section id="about">
      <AboutSection />
      </section>
      
      <section id="menu">
      <MenuSection />
      </section>

      <section id="testimonials">
      <Testimonials />
      </section>

      <section id="lokasi">
      <LocationSection />
      </section>

      <Footer />
    </>
  )
}