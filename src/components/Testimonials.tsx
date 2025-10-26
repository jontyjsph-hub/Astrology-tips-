import { MessageCircle, CheckCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

const testimonials = [
  {
    name: 'Riya Sharma',
    location: 'Delhi',
    avatar: '👩',
    text: 'Pandit Ji guided me during my breakup. Today we are stronger than ever.',
    rating: 5,
  },
  {
    name: 'Aman Verma',
    location: 'Jaipur',
    avatar: '👨',
    text: 'Family was against our marriage. Within 21 days, everything changed.',
    rating: 5,
  },
  {
    name: 'Neha Patel',
    location: 'Ahmedabad',
    avatar: '👩',
    text: 'His remedies brought peace back into our married life.',
    rating: 5,
  },
  {
    name: 'Divya Singh',
    location: 'Mumbai',
    avatar: '👩',
    text: 'After 2 years of silence, my partner called me with apology.',
    rating: 5,
  },
  {
    name: 'Suresh Nair',
    location: 'Kochi',
    avatar: '👨',
    text: 'Negativity removed, life feels positive again.',
    rating: 5,
  },
  {
    name: 'Anjali Kapoor',
    location: 'Chandigarh',
    avatar: '👩',
    text: 'Parents agreed happily after matchmaking guidance.',
    rating: 5,
  },
  {
    name: 'Mohit Gupta',
    location: 'Pune',
    avatar: '👨',
    text: 'Career improved and love stabilized.',
    rating: 5,
  },
  {
    name: 'Priya Das',
    location: 'Kolkata',
    avatar: '👩',
    text: 'Accurate predictions. Real guidance.',
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const whatsappUrl = 'https://wa.me/918239554770';

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const visibleTestimonials = [
    testimonials[currentIndex],
    testimonials[(currentIndex + 1) % testimonials.length],
    testimonials[(currentIndex + 2) % testimonials.length],
  ];

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-orange-50 to-white"></div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Real Stories • <span className="text-transparent bg-clip-text bg-gradient-to-r from-light-orange to-gold">Real Results</span>
          </h2>
          <p className="text-lg text-gray-600">
            Hear from our satisfied clients across India
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleTestimonials.map((testimonial, index) => (
              <div
                key={`${testimonial.name}-${index}`}
                className="glass-card rounded-[30px] p-6 shadow-lg hover:gold-glow transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-light-orange to-gold flex items-center justify-center text-3xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-gold text-lg">★</span>
                  ))}
                </div>

                <p className="text-gray-700 mb-4 italic">
                  "{testimonial.text}"
                </p>

                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-600 font-medium">Verified Client</span>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full glass-dark hover:bg-light-orange hover:text-white px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex ? 'bg-light-orange w-6' : 'bg-gray-300'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
