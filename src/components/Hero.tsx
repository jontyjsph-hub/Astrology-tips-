import { MessageCircle } from 'lucide-react';

export default function Hero() {
  const whatsappUrl = 'https://wa.me/918239554770';

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-orange-50"></div>

      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 border-2 border-light-orange rounded-full animate-rotate-slow"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 border-2 border-gold rounded-full animate-rotate-slow" style={{ animationDirection: 'reverse' }}></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 bg-gradient-to-br from-light-orange to-gold rounded-full blur-3xl opacity-30 animate-pulse"></div>
            <div className="relative w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-light-orange to-gold p-2">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <div className="text-7xl">🕉️</div>
              </div>
            </div>
          </div>

          <h1 className="font-playfair text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Pandit Ji – Expert in<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-light-orange to-gold">
              Love & Marriage Astrology
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-700 mb-10 max-w-3xl mx-auto leading-relaxed">
            Get instant solutions for love problems, marriage delay, breakup issues
            <br />
            <span className="text-light-orange font-semibold">100% Confidential</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group glass-card px-8 py-4 rounded-full hover:gold-glow transition-all duration-300 hover:scale-105 flex items-center gap-3 shadow-lg"
            >
              <MessageCircle className="w-6 h-6 text-green-600" />
              <span className="font-semibold text-gray-900">Chat on WhatsApp</span>
            </a>
            <a
              href="#services"
              className="glass-dark px-8 py-4 rounded-full hover:bg-light-orange hover:text-white transition-all duration-300 hover:scale-105 shadow-lg font-semibold"
            >
              Explore Services
            </a>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-gold text-2xl">⭐</span>
              <span className="text-gray-700">4.9/5 Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gold text-2xl">✅</span>
              <span className="text-gray-700">10,000+ Happy Clients</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gold text-2xl">🔒</span>
              <span className="text-gray-700">100% Privacy</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
