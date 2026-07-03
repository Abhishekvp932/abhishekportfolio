import Hero from '@/components/portfolio/Hero';
import About from '@/components/portfolio/About';
import Projects from '@/components/portfolio/Projects';
import Footer from '@/components/portfolio/Footer';

function App() {
  return (


    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-indigo-500/30">
      <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
        <Hero />

        <About />
        <Projects />
        
        <Footer />
      </div>
    </div>
  )
}

export default App