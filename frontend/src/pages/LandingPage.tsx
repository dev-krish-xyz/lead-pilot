import LandingNav from '../components/landing/LandingNav';
import Hero from '../components/landing/Hero';
import TrustBar from '../components/landing/TrustBar';
import Manifesto from '../components/landing/Manifesto';
import System from '../components/landing/System';
import Platform from '../components/landing/Platform';
import StatsBand from '../components/landing/StatsBand';
import Testimonial from '../components/landing/Testimonial';
import Pricing from '../components/landing/Pricing';
import FAQ from '../components/landing/FAQ';
import FinalCTA from '../components/landing/FinalCTA';
import Footer from '../components/landing/Footer';

export default function LandingPage() {
  return (
    <div className="lp min-h-screen antialiased">
      <div className="lp-grain" aria-hidden />
      <LandingNav />
      <main>
        <Hero />
        <TrustBar />
        <Manifesto />
        <System />
        <Platform />
        <StatsBand />
        <Testimonial />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
