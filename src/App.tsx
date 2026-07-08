import Hero from './sections/Hero'
import WorkReel from './sections/WorkReel'
import About from './sections/About'
import Services from './sections/Services'
import Projects from './sections/Projects'
import Contact from './sections/Contact'

export default function App() {
  return (
    <main className="w-full overflow-x-hidden bg-white">
      <Hero />
      <WorkReel />
      <About />
      <Services />
      <Projects />
      <Contact />
    </main>
  )
}
