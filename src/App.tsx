import { useState } from 'react'
import { About } from './components/About'
import { Booking } from './components/Booking'
import { Brands } from './components/Brands'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Perks } from './components/Perks'
import { Services } from './components/Services'
import type { BookingTopic } from './data/site'
import { scrollToSection } from './scroll'

export default function App() {
  const [picked, setPicked] = useState<BookingTopic[]>([])
  const [plate, setPlate] = useState('')

  const toggle = (t: BookingTopic) =>
    setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]))

  const bookService = (t: BookingTopic) => {
    setPicked((p) => (p.includes(t) ? p : [...p, t]))
    scrollToSection('bestill')
  }

  const startBooking = () => {
    scrollToSection('bestill')
    setTimeout(() => document.getElementById('booking-name')?.focus({ preventScroll: true }), 600)
  }

  return (
    <div className="page">
      <Header />
      <main>
        <Hero plate={plate} onPlate={setPlate} onStart={startBooking} />
        <Perks />
        <Services onBook={bookService} />
        <Brands />
        <About />
        <Booking picked={picked} onToggle={toggle} onClearPicked={() => setPicked([])} plate={plate} onPlate={setPlate} />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
