import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Apps from './components/Apps'
import Reviews from './components/Reviews'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <Navbar />
      <main>
        <Hero />
        <Apps />
        <Reviews />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
