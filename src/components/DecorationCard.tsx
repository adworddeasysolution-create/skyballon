import {Phone} from 'lucide-react';
import {motion} from 'motion/react';
import {BUSINESS_DETAILS} from '../constants';

interface DecorationCardProps {
  title: string;
  image: string;
  price: string;
  description: string;
  key?: string | number;
}

export default function DecorationCard({title, image, price, description}: DecorationCardProps) {
  const whatsappMsg = encodeURIComponent(`Hi Sky Pop Balloon Decoration, I want to book ${title} in Jaipur.`);
  const whatsappUrl = `https://wa.me/${BUSINESS_DETAILS.whatsapp.replace('+', '')}?text=${whatsappMsg}`;

  return (
    <motion.div
      initial={{opacity: 0, scale: 0.95}}
      whileInView={{opacity: 1, scale: 1}}
      viewport={{once: true}}
      className="premium-card bg-white"
    >
      <div className="relative h-60 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-brand-luxury/90 text-white px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm">
          {price}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-[18px] font-bold mb-2">{title}</h3>
        <p className="text-gray-500 text-xs mb-4 leading-relaxed">{description}</p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-brand-luxury text-white text-sm font-bold hover:bg-brand-luxury/90 transition-all hover:shadow-lg"
        >
          <Phone size={14} />
          Book on WhatsApp
        </a>
      </div>
    </motion.div>
  );
}
