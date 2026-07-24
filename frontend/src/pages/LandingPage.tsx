import LandingNav from '../components/landing/LandingNav';
import Hero from '../components/landing/Hero';
import TrustBar from '../components/landing/TrustBar';
import Features from '../components/landing/Features';
import Platform from '../components/landing/Platform';
import Showcase from '../components/landing/Showcase';
import StatsBand from '../components/landing/StatsBand';
import HowItWorks from '../components/landing/HowItWorks';
import Testimonial from '../components/landing/Testimonial';
import Pricing from '../components/landing/Pricing';
import FAQ from '../components/landing/FAQ';
import FinalCTA from '../components/landing/FinalCTA';
import Footer from '../components/landing/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900">
      <LandingNav />
      <main>
        <Hero />
        <TrustBar />
        <Features />
        <Platform />
        <Showcase />
        <StatsBand />
        <HowItWorks />
        <Testimonial />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
