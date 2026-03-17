import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ContactModal from './components/ContactModal'
import Loader from './components/Loader'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import ResultsPage from './pages/ResultsPage'
import ProcessPage from './pages/ProcessPage'
import TestimonialsPage from './pages/TestimonialsPage'
import TeamPage from './pages/TeamPage'
import AdminPage from './pages/AdminPage'

export default function App() {
  const location = useLocation()
  const isAdmin = location.pathname === '/admin'
  const [loading, setLoading] = useState(!isAdmin)
  const [contactOpen, setContactOpen] = useState(false)

  useEffect(() => {
    if (isAdmin) return
    const timer = setTimeout(() => setLoading(false), 2800)
    return () => clearTimeout(timer)
  }, [isAdmin])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && !isAdmin && <Loader key="loader" />}
      </AnimatePresence>

      {(isAdmin || !loading) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: isAdmin ? 0.3 : 0.8 }}
          className="relative"
        >
          {!isAdmin && <Navbar onContact={() => setContactOpen(true)} />}
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<HomePage onContact={() => setContactOpen(true)} />} />
              <Route path="/services" element={<ServicesPage onContact={() => setContactOpen(true)} />} />
              <Route path="/results" element={<ResultsPage onContact={() => setContactOpen(true)} />} />
              <Route path="/process" element={<ProcessPage onContact={() => setContactOpen(true)} />} />
              <Route path="/testimonials" element={<TestimonialsPage onContact={() => setContactOpen(true)} />} />
              <Route path="/team" element={<TeamPage onContact={() => setContactOpen(true)} />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </AnimatePresence>
          {!isAdmin && <Footer />}
          <AnimatePresence>
            {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  )
}
