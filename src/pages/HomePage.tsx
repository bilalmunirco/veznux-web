import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import TrustBar from '../components/TrustBar'
import ProblemSolution from '../components/ProblemSolution'
import Services from '../components/Services'
import Stats from '../components/Stats'
import Testimonials from '../components/Testimonials'
import CTASection from '../components/CTASection'

interface HomePageProps {
  onContact: () => void
}

export default function HomePage({ onContact }: HomePageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Hero onContact={onContact} />
      <TrustBar />
      <ProblemSolution />
      <Services />
      <Stats />
      <Testimonials />
      <CTASection onContact={onContact} />
    </motion.div>
  )
}
