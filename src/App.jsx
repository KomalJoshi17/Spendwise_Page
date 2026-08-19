import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductShowcase from './components/ProductShowcase'
import FeatureSection from './components/FeatureSection'
import CTA from './components/CTA'
import Footer from './components/Footer'
import EasterEgg from './components/EasterEgg'

function App() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <Hero />

      <ProductShowcase />

      <FeatureSection />

      <CTA />

      <Footer />

      <EasterEgg />
    </main>
  )
}

export default App