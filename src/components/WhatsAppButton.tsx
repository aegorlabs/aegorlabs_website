import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '918419957436';
  const defaultMessage = encodeURIComponent(
    'Hello Aegor Labs! I am interested in exploring your AI Workforce solutions and claiming the 5-Seat 5-Day Free Demo.'
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${defaultMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Aegor Labs on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-13 h-13 sm:w-auto sm:h-auto sm:px-4 sm:py-3 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full shadow-2xl hover:shadow-green-500/30 transition-all duration-200 group"
    >
      <div className="flex items-center gap-2.5">
        <div className="relative flex items-center justify-center">
          <MessageCircle className="w-6 h-6 fill-white text-[#25D366]" />
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-300"></span>
          </span>
        </div>
        <div className="hidden sm:flex flex-col text-left pr-1">
          <span className="text-xs font-bold leading-none">Chat on WhatsApp</span>
          <span className="text-[10px] text-green-100 font-medium leading-tight mt-0.5">Direct BD Support</span>
        </div>
      </div>
    </a>
  );
}
