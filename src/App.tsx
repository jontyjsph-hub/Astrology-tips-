import Hero from './components/Hero';
import Services from './components/Services';
import Astrologers from './components/Astrologers';
import Testimonials from './components/Testimonials';
import TrustBadges from './components/TrustBadges';
import Zodiac from './components/Zodiac';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Hero />
      <Services />
      <Astrologers />
      <Testimonials />
      <TrustBadges />
      <Zodiac />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
