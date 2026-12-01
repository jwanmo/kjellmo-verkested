import { useState } from 'react'
import { About } from './components/About'
import { Approvals } from './components/Approvals'
import { Booking } from './components/Booking'
import { Brands } from './components/Brands'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Perks } from './components/Perks'
import { Services } from './components/Services'
import type { BookingTopic } from './data/site'
import { useReveal } from './hooks/useReveal'
import { scrollToSection } from './scroll'

export default function App() {
  const [picked, setPicked] = useState<BookingTopic[]>([])
  useReveal()

  const toggle = (t: BookingTopic) =>
    setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]))

  const bookService = (t: BookingTopic) => {
    setPicked((p) => (p.includes(t) ? p : [...p, t]))
    scrollToSection('bestill')
  }

  return (
    <div className="page">
      <Header />
      <main>
        <Hero />
        <Perks />
        <Approvals />
        <Services onBook={bookService} />
        <Brands />
        <About />
        <Booking picked={picked} onToggle={toggle} onClearPicked={() => setPicked([])} />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
