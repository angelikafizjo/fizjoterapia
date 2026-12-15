import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Process from './sections/Process'
import Contact from './sections/Contact'
import BookingSection from './components/booking/BookingSection'
import LocalBusinessSchema from './components/LocalBusinessSchema'
import Packages from './sections/Packages'
import './App.css'

function App() {
  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            currentObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    revealElements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <LocalBusinessSchema />
      <a className="skip-link" href="#main">
        Przejdź do treści
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Packages />
        <Process />
        <BookingSection />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
