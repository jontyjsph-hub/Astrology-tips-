const zodiacSigns = [
  { name: 'Aries', symbol: '♈', emoji: '🐏' },
  { name: 'Taurus', symbol: '♉', emoji: '🐂' },
  { name: 'Gemini', symbol: '♊', emoji: '👯' },
  { name: 'Cancer', symbol: '♋', emoji: '🦀' },
  { name: 'Leo', symbol: '♌', emoji: '🦁' },
  { name: 'Virgo', symbol: '♍', emoji: '👸' },
  { name: 'Libra', symbol: '♎', emoji: '⚖️' },
  { name: 'Scorpio', symbol: '♏', emoji: '🦂' },
  { name: 'Sagittarius', symbol: '♐', emoji: '🏹' },
  { name: 'Capricorn', symbol: '♑', emoji: '🐐' },
  { name: 'Aquarius', symbol: '♒', emoji: '🏺' },
  { name: 'Pisces', symbol: '♓', emoji: '🐟' },
];

export default function Zodiac() {
  return (
    <section className="py-16 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-orange-50 to-white"></div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-light-orange to-gold">Zodiac Sign</span>
          </h2>
          <p className="text-lg text-gray-600">
            Discover what the stars have in store for you
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {zodiacSigns.map((sign, index) => (
            <div
              key={index}
              className="glass-card rounded-[30px] p-4 hover:gold-glow transition-all duration-300 hover:scale-110 cursor-pointer group shadow-lg"
            >
              <div className="text-center">
                <div className="text-4xl mb-2 group-hover:scale-125 transition-transform">
                  {sign.emoji}
                </div>
                <div className="text-2xl text-light-orange mb-1 font-bold">
                  {sign.symbol}
                </div>
                <p className="text-xs font-medium text-gray-700">
                  {sign.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
