import {useParams, useNavigate} from 'react-router-dom';
import {motion} from 'motion/react';
import {ArrowLeft, Sparkles, MessageCircle, Loader2} from 'lucide-react';
import {BUSINESS_DETAILS, FAQS} from '../constants';
import DecorationCard from '../components/DecorationCard';
import {useEffect, useState} from 'react';

interface Decoration {
  id: number;
  title: string;
  description: string;
  price: string;
  image: string;
}

interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  slug: string;
}

export default function ServiceCategory() {
  const {slug} = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState<Service | null>(null);
  const [decorations, setDecorations] = useState<Decoration[]>([]);
  const [loading, setLoading] = useState(true);
  const [otherServices, setOtherServices] = useState<Service[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchData = async () => {
      setLoading(true);
      try {
        const sRes = await fetch(`/api/services/${slug}`);
        const sData = await sRes.json();
        if (sData.error) throw new Error(sData.error);
        setService(sData);

        const dRes = await fetch(`/api/decorations/${sData.id}`);
        const dData = await dRes.json();
        setDecorations(dData);

        const allRes = await fetch('/api/services');
        const allData = await allRes.json();
        setOtherServices(allData.filter((s: Service) => s.slug !== slug).slice(0, 3));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 space-y-4">
        <Loader2 className="animate-spin text-pink-500" size={48} />
        <p className="text-gray-500 font-medium">Loading decoration ideas...</p>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-brand-luxury mb-4">Service Not Found</h2>
        <button onClick={() => navigate('/')} className="text-pink-500 font-bold flex items-center gap-2 mx-auto">
          <ArrowLeft size={16} /> Back to Home
        </button>
      </div>
    );
  }

  const whatsappMsg = encodeURIComponent(`Hi Sky Pop Balloon Decoration, I'm interested in ${service.title} services in Jaipur.`);
  const whatsappUrl = `https://wa.me/${BUSINESS_DETAILS.whatsapp.replace('+', '')}?text=${whatsappMsg}`;

  return (
    <div className="overflow-hidden">
      {/* Service Hero */}
      <section className="relative h-[40vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-luxury/60 backdrop-blur-[2px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center text-white space-y-4 md:space-y-6">
          <motion.div
            initial={{opacity: 0, y: 30}}
            animate={{opacity: 1, y: 0}}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] md:text-xs font-bold uppercase tracking-widest mb-2"
          >
            <Sparkles size={14} className="text-brand-pink" />
            Premium Event Styling
          </motion.div>
          <motion.h1
            initial={{opacity: 0, y: 30}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.1}}
            className="text-white text-[28px] md:text-[30px]"
          >
            {service.title}
          </motion.h1>
          <motion.p
            initial={{opacity: 0, y: 30}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.2}}
            className="max-w-2xl mx-auto text-gray-200 text-sm md:text-base leading-relaxed px-4"
          >
            {service.longDescription}
          </motion.p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="space-y-6 md:space-y-8">
              <div className="space-y-4">
                <h2 className="text-brand-luxury">Transform Your Space with Dreamy {service.title}</h2>
                <div className="w-20 h-1.5 bg-brand-pink rounded-full" />
              </div>
              <div className="space-y-4 md:space-y-6 text-gray-600 text-sm md:text-base leading-relaxed">
                <p>
                  At Sky Pop Balloon Decoration, we specialize in creating magical atmospheres for your {service.title.toLowerCase()}. Our team in Jaipur focuses on every tiny detail.
                </p>
                <p>
                  Whether you prefer soft pastel aesthetics or bold vibrant colors, our premium {service.title.toLowerCase()} packages are designed to impress your guests.
                </p>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                {['Custom Backdrops', 'Organic Balloon Garlands', 'Personalized Signage', 'Thematic Foil Balloons'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm font-medium text-brand-luxury">
                    <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-brand-pink/30 flex items-center justify-center shrink-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-luxury" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <a
                  href={whatsappUrl}
                  className="inline-flex items-center gap-3 w-full md:w-auto justify-center px-8 py-4 rounded-full bg-brand-luxury text-white font-bold hover:shadow-xl transition-all"
                >
                  <MessageCircle size={20} />
                  Enquire on WhatsApp
                </a>
              </div>
            </div>

            <div className="hidden md:grid grid-cols-2 gap-4">
              <div className="rounded-3xl overflow-hidden aspect-[4/5] shadow-lg">
                <img src={`${service.image}&v=1`} className="w-full h-full object-cover" alt="Service Detail 1" />
              </div>
              <div className="rounded-3xl overflow-hidden aspect-[4/5] shadow-lg mt-12">
                <img src={`${service.image}&v=2`} className="w-full h-full object-cover" alt="Service Detail 2" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Decoration Cards Grid with Mobile Slider */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16 space-y-4">
            <h2 className="text-brand-luxury">{service.title} Decoration Ideas</h2>
            <p className="text-gray-500 text-sm">Choose from our curated collection of premium designs in Jaipur.</p>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {decorations.map((idea) => (
              <DecorationCard
                key={idea.id}
                title={idea.title}
                image={idea.image}
                price={idea.price}
                description={idea.description}
              />
            ))}
          </div>

          {/* Mobile Slider */}
          <div className="md:hidden -mx-4 px-4 pb-4 flex overflow-x-auto gap-6 snap-x scrollbar-hide">
            {decorations.map((idea) => (
              <div key={idea.id} className="min-w-[85vw] snap-center">
                <DecorationCard
                  title={idea.title}
                  image={idea.image}
                  price={idea.price}
                  description={idea.description}
                />
              </div>
            ))}
          </div>
          
          <div className="md:hidden flex justify-center gap-2 mt-4">
             <div className="w-12 h-1 bg-brand-pink rounded-full opacity-50" />
             <div className="w-6 h-1 bg-brand-pink rounded-full" />
             <div className="w-12 h-1 bg-brand-pink rounded-full opacity-50" />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-12 md:mb-16 space-y-4">
            <h2 className="text-brand-luxury">{service.title} FAQs</h2>
            <p className="text-gray-500 text-sm">Common questions about our {service.title.toLowerCase()} service.</p>
          </div>

          <div className="grid gap-4 md:gap-6">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="p-6 md:p-8 rounded-3xl bg-gray-50 border border-gray-100">
                <h4 className="text-base md:text-lg font-bold text-brand-luxury mb-2 md:mb-3">{faq.question}</h4>
                <p className="text-xs md:text-sm text-gray-500 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-brand-luxury mb-8 md:mb-12">Other Popular Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {otherServices.map((s) => (
              <div key={s.id} onClick={() => navigate(`/service/${s.slug}`)} className="cursor-pointer group">
                <div className="rounded-3xl overflow-hidden aspect-video mb-4 relative">
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                </div>
                <h4 className="text-brand-luxury font-bold group-hover:text-pink-500 transition-colors text-lg">{s.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

