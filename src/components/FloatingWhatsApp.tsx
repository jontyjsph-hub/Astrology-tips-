import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  const whatsappUrl = 'https://wa.me/918239554770';

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 glass-card px-6 py-4 rounded-full shadow-2xl hover:gold-glow transition-all duration-300 hover:scale-110 animate-pulse-glow flex items-center gap-3 group"
    >
      <MessageCircle className="w-6 h-6 text-green-600 animate-bounce" />
      <span className="font-semibold text-gray-900 hidden sm:inline">
        Talk to Pandit Ji
      </span>
      <span className="text-sm text-gray-600 hidden md:inline">
        +91 8239554770
      </span>
    </a>
  );
}
