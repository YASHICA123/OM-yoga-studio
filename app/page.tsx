import HeaderRefined from '@/components/header-refined'
import HeroEnhanced from '@/components/hero-enhanced'
import AboutMe from '@/components/about-me'
import About from '@/components/about'
import AyurvedicProducts from '@/components/ayurvedic-products'
import TestimonialsImproved from '@/components/testimonials-improved'
import ContactImproved from '@/components/contact-improved'
import Footer from '@/components/footer'
import SectionDivider from '@/components/section-divider'
import MobileFooterCTA from '@/components/mobile-footer-cta'

export default function Home() {
  return (
    <>
      <HeaderRefined />
      <main className="pb-32 md:pb-0">
        <HeroEnhanced />
        <SectionDivider />
        <AboutMe />
        <SectionDivider />
        <About />
        <SectionDivider />
        <AyurvedicProducts />
        <SectionDivider />
        <TestimonialsImproved />
        <SectionDivider />
        <ContactImproved />
      </main>
      <Footer />
      <MobileFooterCTA />
    </>
  )
}
