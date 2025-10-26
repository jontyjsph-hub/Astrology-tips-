import { Lock, CheckCircle, Zap, Phone, Star } from 'lucide-react';

const badges = [
  {
    icon: Lock,
    text: '100% Privacy Guaranteed',
  },
  {
    icon: CheckCircle,
    text: 'Proven Vedic Solutions',
  },
  {
    icon: Zap,
    text: 'Quick & Effective Results',
  },
  {
    icon: Phone,
    text: '24/7 WhatsApp Support',
  },
  {
    icon: Star,
    text: 'Rated 4.9/5 by 10,000+ Clients',
  },
];

export default function TrustBadges() {
  return (
    <section className="py-16 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-100 via-white to-orange-100"></div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {badges.map((badge, index) => (
              <div
                key={index}
                className="glass-card rounded-[30px] p-6 text-center hover:gold-glow transition-all duration-300 hover:scale-105 shadow-lg"
              >
                <div className="bg-gradient-to-br from-light-orange to-gold w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <badge.icon className="w-8 h-8 text-white" />
                </div>
                <p className="text-sm font-medium text-gray-800 leading-tight">
                  {badge.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
