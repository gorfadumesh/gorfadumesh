import { useSiteEffects } from './hooks/useSiteEffects.js'
import { SiteHeader } from './components/SiteHeader.jsx'
import { SiteFooter } from './components/SiteFooter.jsx'
import { Hero } from './sections/Hero.jsx'
import { Proof } from './sections/Proof.jsx'
import { Experience } from './sections/Experience.jsx'
import { Work } from './sections/Work.jsx'
import { Method } from './sections/Method.jsx'
import { Stack } from './sections/Stack.jsx'
import { About } from './sections/About.jsx'
import { Faq } from './sections/Faq.jsx'
import { Contact } from './sections/Contact.jsx'

export default function App() {
  useSiteEffects()
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Proof />
        <Experience />
        <Work />
        <Method />
        <Stack />
        <About />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
