import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {useNavigate} from 'react-router-dom';

interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  slug: string;
  key?: string | number;
}

export default function ServiceCard({title, description, image, slug}: ServiceCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true}}
      className="premium-card group"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-6">
        <h3 className="text-[22px] font-display font-bold mb-2 group-hover:text-pink-500 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 text-sm mb-6 line-clamp-2">
          {description}
        </p>
        <button
          onClick={() => navigate(`/service/${slug}`)}
          className="flex items-center gap-2 text-sm font-bold text-brand-luxury hover:text-pink-500 transition-colors"
        >
          View Decoration Ideas
          <ArrowRight size={16} />
        </button>
      </div>
    </motion.div>
  );
}
