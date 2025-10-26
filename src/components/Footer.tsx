import { MessageCircle, Facebook, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  const whatsappUrl = 'https://wa.me/918239554770';
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden">
      <div className="glass-dark backdrop-blur-lg py-12 px-4">
        <div className="container mx-auto">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="text-3xl">🕉️</div>
                  <h3 className="font-playfair text-2xl font-bold text-gray-900">
                    Astrology Tips
                  </h3>
                </div>
                <p className="text-gray-700 text-sm">
                  Expert Vedic astrology solutions for love, marriage, career, and life problems.
                  100% confidential and effective.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#" className="text-gray-700 hover:text-light-orange transition-colors">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="text-gray-700 hover:text-light-orange transition-colors">
                      Services
                    </a>
                  </li>
                  <li>
                    <a href="#testimonials" className="text-gray-700 hover:text-light-orange transition-colors">
                      Testimonials
                    </a>
                  </li>
                  <li>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-light-orange transition-colors">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Connect With Us</h4>
                <div className="flex gap-3 mb-4">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:gold-glow transition-all"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-5 h-5 text-light-orange" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:gold-glow transition-all"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5 text-light-orange" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:gold-glow transition-all"
                    aria-label="YouTube"
                  >
                    <Youtube className="w-5 h-5 text-light-orange" />
                  </a>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full hover:gold-glow transition-all text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4 text-green-600" />
                  Chat Now on WhatsApp
                </a>
              </div>
            </div>

            <div className="border-t border-gray-300 pt-6 text-center">
              <p className="text-sm text-gray-700">
                {currentYear} Astrology Tips. All rights reserved.
              </p>
              <p className="text-xs text-gray-600 mt-2">
                For consultation: +91 8239554770
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
