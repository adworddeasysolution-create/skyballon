import {Phone} from 'lucide-react';
import {motion} from 'motion/react';
import {BUSINESS_DETAILS} from '../constants';

export default function WhatsAppButton() {
  const message = encodeURIComponent("Hi Sky Pop Balloon Decoration, I want to inquire about decoration services in Jaipur.");
  const whatsappUrl = `https://wa.me/${BUSINESS_DETAILS.whatsapp.replace('+', '')}?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{scale: 0, opacity: 0}}
      animate={{scale: 1, opacity: 1}}
      whileHover={{scale: 1.1}}
      whileTap={{scale: 0.9}}
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl transition-transform"
      aria-label="Contact on WhatsApp"
    >
      <Phone size={32} />
      <span className="absolute -top-2 -left-2 flex h-5 w-5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-5 w-5 bg-green-500 border-2 border-white"></span>
      </span>
    </motion.a>
  );
}
