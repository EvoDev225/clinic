import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Poles from './components/Poles.jsx'
import Experience from './components/Experience.jsx'
import Examens, { Galerie } from './components/Examens.jsx'
import RendezVous from './components/RendezVous.jsx'
import Centres from './components/Centres.jsx'
import Avis from './components/Avis.jsx'
import Infos from './components/Infos.jsx'
import { Contact, Faq, Footer } from './components/Fin.jsx'
import Flottants from './components/Flottants.jsx'

export default function App() {
  return (
    <div id="haut">
      <Nav />
      <main>
        <Hero />
        <Poles />
        <Experience />
        <Examens />
        <Galerie />
        <RendezVous />
        <Centres />
        <Avis />
        <Infos />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Flottants />
    </div>
  )
}
