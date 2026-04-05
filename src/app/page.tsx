import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import { About, Testimonials, Contact, Footer } from '@/components/Sections'

export default function Home() {
  return (
    <>
      <Nav />

      <Hero />

      <hr className="sec-divider" />

      <Services />

      <hr className="sec-divider" />

      <About />

      <hr className="sec-divider" />

      <Testimonials />

      <hr className="sec-divider" />

      <Contact />

      <Footer />
    </>
  )
}
