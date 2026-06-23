import UrgencyStrip from '@/components/UrgencyStrip'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import WhyChooseUs from '@/components/WhyChooseUs'
import Services from '@/components/Services'
import Reviews from '@/components/Reviews'
import About from '@/components/About'
import CtaBanner from '@/components/CtaBanner'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import FloatingButtons from '@/components/FloatingButtons'

export default function Home() {
  return (
    <>
      <UrgencyStrip />
      <Navbar />
      <main>
        <Hero />
        <WhyChooseUs />
        <Services />
        <Reviews />
        <About />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  )
}
