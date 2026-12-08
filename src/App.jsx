import { Background, ScrollProgress } from './ui'
import Nav from './sections/Nav'
import Hero from './sections/Hero'
import HeroBento from './sections/HeroBento'
import HeroStudio from './sections/HeroStudio'
import Showcase from './sections/Showcase'
import StyleSwitch from './sections/StyleSwitch'
import Strip from './sections/Strip'
import Features from './sections/Features'
import Platform from './sections/Platform'
import MobileApp from './sections/MobileApp'
import Problem from './sections/Problem'
import Testimonials from './sections/Testimonials'
import How from './sections/How'
import Pricing from './sections/Pricing'
import Download from './sections/Download'
import Faq from './sections/Faq'
import FinalCta from './sections/FinalCta'
import Footer from './sections/Footer'
import StickyCta from './sections/StickyCta'

export default function App() {
  const skin = document.documentElement.dataset.skin
  return (
    <>
      <Background />
      <ScrollProgress />
      <Nav />
      <main>
        {skin === 'classic' ? <Hero /> : skin === 'bento' ? <HeroBento /> : <HeroStudio />}
        {skin === 'studio' ? <Showcase /> : <Strip />}
        <Problem />
        <Features />
        <Platform />
        <MobileApp />
        <Testimonials />
        <How />
        <Pricing />
        <Download />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyCta />
      <StyleSwitch />
    </>
  )
}
