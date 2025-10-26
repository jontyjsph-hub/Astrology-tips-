import { MessageCircle, Award, BookOpen } from 'lucide-react';
import { useState } from 'react';

const astrologers = [
  {
    name: 'Pandit Rajesh Sharma',
    experience: '15+ Years',
    specialization: 'Love & Marriage',
    certification: 'Vedic Certified',
  },
  {
    name: 'Pandit Arun Kumar',
    experience: '12+ Years',
    specialization: 'Career & Finance',
    certification: 'Vedic Certified',
  },
  {
    name: 'Pandit Vikram Singh',
    experience: '10+ Years',
    specialization: 'Family Relations',
    certification: 'Vedic Certified',
  },
];

export default function Astrologers() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const whatsappUrl = 'https://wa.me/918239554770';

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % astrologers.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + astrologers.length) % astrologers.length);
  };

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-100 via-white to-orange-100"></div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Meet Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-light-orange to-gold">Expert Pandits</span>
          </h2>
          <p className="text-lg text-gray-600">
            Experienced Vedic astrologers at your service
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {astrologers.map((astrologer, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-4">
                    <div className="glass-card rounded-[30px] p-8 max-w-md mx-auto shadow-xl">
                      <div className="relative mb-6">
                        <div className="absolute inset-0 bg-gradient-to-br from-light-orange to-gold rounded-full blur-2xl opacity-20 animate-pulse"></div>
                        <div className="relative w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-light-orange to-gold p-1">
                          <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                            <div className="text-6xl">🙏</div>
                          </div>
                        </div>
                      </div>

                      <h3 className="font-playfair text-2xl font-bold text-gray-900 text-center mb-2">
                        {astrologer.name}
                      </h3>

                      <div className="flex flex-wrap justify-center gap-3 mb-6">
                        <span className="glass-dark px-4 py-1 rounded-full text-sm font-medium text-light-orange flex items-center gap-1">
                          <Award className="w-4 h-4" />
                          {astrologer.experience}
                        </span>
                        <span className="glass-dark px-4 py-1 rounded-full text-sm font-medium text-gold flex items-center gap-1">
                          <BookOpen className="w-4 h-4" />
                          {astrologer.certification}
                        </span>
                      </div>

                      <p className="text-center text-gray-700 mb-6">
                        Specialist in <span className="font-semibold text-light-orange">{astrologer.specialization}</span>
                      </p>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full glass-dark hover:bg-light-orange hover:text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 group"
                      >
                        <MessageCircle className="w-5 h-5" />
                        Consult Now on WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 glass-card rounded-full flex items-center justify-center hover:gold-glow transition-all"
              aria-label="Previous"
            >
              ‹
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 glass-card rounded-full flex items-center justify-center hover:gold-glow transition-all"
              aria-label="Next"
            >
              ›
            </button>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {astrologers.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex ? 'bg-light-orange w-8' : 'bg-gray-300'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
