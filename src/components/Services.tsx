import { Heart, Users, Sparkles, Home, Briefcase, Star, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Heart,
    title: 'Love Problem Solution',
    description: 'Resolve conflicts and strengthen your relationship',
  },
  {
    icon: Users,
    title: 'Inter-caste Marriage Solution',
    description: 'Overcome family objections with proven remedies',
  },
  {
    icon: Sparkles,
    title: 'Love Marriage Approval',
    description: 'Get your parents blessing with astrological guidance',
  },
  {
    icon: Heart,
    title: 'Lost Love Back',
    description: 'Reunite with your partner through Vedic solutions',
  },
  {
    icon: Users,
    title: 'Husband-Wife Disputes',
    description: 'Bring harmony back into your married life',
  },
  {
    icon: Home,
    title: 'Family & In-laws Issues',
    description: 'Create peaceful relationships at home',
  },
  {
    icon: Star,
    title: 'Kundli Milan & Matchmaking',
    description: 'Ensure compatibility for a blissful marriage',
  },
  {
    icon: Briefcase,
    title: 'Career & Finance Astrology',
    description: 'Unlock success and prosperity in your life',
  },
];

export default function Services() {
  const whatsappUrl = 'https://wa.me/918239554770';

  return (
    <section id="services" className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-orange-50 to-white"></div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-light-orange to-gold">Services</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Expert Vedic solutions for all your life problems
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="glass-card rounded-[30px] p-6 hover:gold-glow transition-all duration-300 hover:scale-105 group shadow-lg"
            >
              <div className="bg-gradient-to-br from-light-orange to-gold w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <service.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-xl text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {service.description}
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-light-orange font-semibold hover:gap-3 transition-all group"
              >
                WhatsApp Solution
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
