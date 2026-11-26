import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '918419957436';
  const defaultMessage = encodeURIComponent(
    'Hello Aegor Labs! I am interested in exploring your AI Workforce solutions and would like to claim the 5-Seat 5-Day Free Demo.'
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${defaultMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Aegor Labs on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white px-4 py-3 rounded-full shadow-2xl hover:shadow-green-500/30 hover:scale-105 active:scale-95 transition-all duration-300 group"
    >
      <div className="relative">
        <MessageCircle className="w-6 h-6 fill-white text-[#25D366]" />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
        </span>
      </div>
      <div className="hidden sm:flex flex-col text-left">
        <span className="text-xs font-bold leading-tight">Chat on WhatsApp</span>
        <span className="text-[10px] text-green-100 font-medium leading-none">Instant 5-Day Demo Help</span>
      </div>
    </a>
  );
}
