import {motion} from 'motion/react';
import {ArrowRight, Star, ShieldCheck, Clock, Sparkles, Phone} from 'lucide-react';
import {BUSINESS_DETAILS, TRENDING_IDEAS, TESTIMONIALS, FAQS} from '../constants';
import ServiceCard from '../components/ServiceCard';
import {useEffect, useState} from 'react';

interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  slug: string;
}

export default function Home() {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    fetch('/api/services')
      .then(res => res.json())
      .then(data => setServices(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center pt-10 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />
          <img
            src="/assets/hero-1.jpg"
            alt="Premium Balloon Decoration Jaipur"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <motion.div
            initial={{opacity: 0, x: -50}}
            animate={{opacity: 1, x: 0}}
            transition={{duration: 0.8}}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-pink-100 text-pink-600 text-xs font-bold uppercase tracking-wider mb-6">
              #1 Balloon Decorators in Jaipur
            </span>
            <h1 className="text-[28px] md:text-[30px] leading-[1.1] mb-6 font-display font-bold text-brand-luxury">
              Transform Your Moments into <span className="text-pink-500">Luxurious Memories</span>
            </h1>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed max-w-lg">
              Premium, creative, and sophisticated balloon decorations for every special occasion in Jaipur. From intimate surprises to grand corporate events.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#services"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand-luxury text-white font-bold hover:bg-brand-luxury/90 transition-all shadow-xl hover:shadow-2xl"
              >
                View All Services
                <ArrowRight size={20} />
              </a>
              <a
                href={`https://wa.me/${BUSINESS_DETAILS.whatsapp.replace('+', '')}`}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-brand-luxury text-brand-luxury font-bold hover:bg-brand-luxury hover:text-white transition-all"
              >
                Free Consultation
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{opacity: 0, scale: 0.9}}
              whileInView={{opacity: 1, scale: 1}}
              viewport={{once: true}}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
                <img
                  src="/assets/about.png"
                  alt="About Sky Pop Balloon Decoration"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-brand-pink p-8 rounded-[30px] shadow-xl max-w-[240px] hidden md:block">
                <p className="text-[24px] font-bold text-brand-luxury mb-1">500+</p>
                <p className="text-xs font-medium text-brand-luxury/70 uppercase">Successful Events in Jaipur</p>
              </div>
            </motion.div>

            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-brand-luxury">Premium Decorations for Your Special Days</h2>
                <div className="w-20 h-1.5 bg-brand-pink rounded-full" />
              </div>
              <p className="text-gray-600 leading-relaxed">
                Sky Pop Balloon Decoration is Jaipur's most trusted name for high-end event styling. We don't just put up balloons; we create atmospheric experiences that reflect your personal style and the magnitude of your celebration.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {icon: <Sparkles className="text-pink-500" />, title: "Creative Designs", desc: "Unique themes customized for you."},
                  {icon: <Clock className="text-purple-500" />, title: "Ontime Delivery", desc: "Punctuality is our top priority."},
                  {icon: <ShieldCheck className="text-blue-500" />, title: "Premium Quality", desc: "We use only high-grade materials."},
                  {icon: <Star className="text-gold-500" />, title: "Trusted Pros", desc: "Expert staff with years of experience."},
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-brand-luxury">{item.title}</h4>
                      <p className="text-xs text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-brand-luxury">Our Premium Decoration Services</h2>
            <p className="text-gray-500 text-sm">Explore our wide range of event decoration categories tailored for every occasion in Jaipur.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                id={service.id}
                title={service.title}
                description={service.description}
                image={service.image}
                slug={service.slug}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Ideas */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="space-y-4">
              <h2 className="text-brand-luxury">Trending Decoration Ideas</h2>
              <p className="text-gray-500 text-sm">See what's currently popular in the event decoration industry.</p>
            </div>
            <a href="#gallery" className="text-sm font-bold text-pink-500 flex items-center gap-2">
              View Full Gallery <ArrowRight size={16} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TRENDING_IDEAS.map((idea, idx) => (
              <motion.div
                key={idx}
                initial={{opacity: 0, scale: 0.95}}
                whileInView={{opacity: 1, scale: 1}}
                viewport={{once: true}}
                className="relative group rounded-3xl overflow-hidden aspect-[4/3]"
              >
                <img
                  src={idea.image}
                  alt={idea.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <p className="text-white font-display font-bold text-lg">{idea.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-brand-luxury text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-white">Our Masterpieces</h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto italic">“Every event is a canvas, and we are the artists.”</p>
          </div>

           <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
      {services.map((service, idx) => (
        <motion.div
          key={service.id}
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.5, delay: idx * 0.1}}
          className="break-inside-avoid rounded-3xl overflow-hidden group cursor-pointer relative shadow-xl"
        >
          <img
            src={service.image}
            alt={service.title}
            className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

           
        </motion.div>
      ))}
    </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1 space-y-12">
              <div className="space-y-4">
                <h2 className="text-brand-luxury">The Sky Pop Difference</h2>
                <div className="w-20 h-1.5 bg-brand-pink rounded-full" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  {title: 'Custom Themes', desc: 'No more cookie-cutter designs. We build around your vision.'},
                  {title: 'Quality Balloons', desc: 'We only use semi-permanent, high-quality latex and foil balloons.'},
                  {title: 'Safe Rigging', desc: 'Safe installation that protects your venue walls and ceilings.'},
                  {title: 'Eco Friendly', desc: 'Options for biodegradable balloons for conscious celebrations.'}
                ].map((item, idx) => (
                  <div key={idx} className="space-y-2">
                    <h4 className="text-lg font-bold text-brand-luxury flex items-center gap-2">
                      <Star size={16} className="text-pink-500 fill-pink-500" />
                      {item.title}
                    </h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="rounded-3xl overflow-hidden aspect-[3/4]">
                  <img src="/assets/birthday.webp" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-3xl overflow-hidden aspect-square">
                  <img src="/assets/bride.png" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden aspect-square">
                  <img src="/assets/romantic.webp" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-3xl overflow-hidden aspect-[3/4]">
                  <img src="/assets/haldi.webp" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-brand-luxury">What Our Clients Say</h2>
            <div className="flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />)}
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-8 overflow-x-auto pb-8 snap-x">
            {TESTIMONIALS.map((testimonial, idx) => (
              <motion.div
                key={idx}
                whileHover={{y: -10}}
                className="flex-shrink-0 w-full md:w-[400px] bg-white p-10 rounded-[32px] shadow-sm snap-center"
              >
                <div className="space-y-6">
                  <p className="text-lg italic text-gray-700 leading-relaxed">
                    “{testimonial.text}”
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-pink flex items-center justify-center font-bold text-brand-luxury">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-brand-luxury">{testimonial.name}</p>
                      <p className="text-xs text-gray-500">Verified Customer</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-brand-luxury">Frequently Asked Questions</h2>
            <p className="text-gray-500 text-sm">Everything you need to know about our services.</p>
          </div>

          <div className="space-y-6">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
                <h4 className="font-bold text-brand-luxury mb-2">{faq.question}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="pink-purple-gradient rounded-[40px] p-12 md:p-20 text-center space-y-8 shadow-3xl">
            <h2 className="text-brand-luxury max-w-2xl mx-auto">
              Ready to create something magical for your next event?
            </h2>
            <p className="text-brand-luxury/80 max-w-lg mx-auto">
              Get a personalized quote for your decoration within 15 minutes on WhatsApp.
            </p>
            <a
              href={`https://wa.me/${BUSINESS_DETAILS.whatsapp.replace('+', '')}`}
              className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-brand-luxury text-white font-bold text-lg hover:scale-105 transition-transform"
            >
              Consult us on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Contact & Map Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-12">
              <div className="space-y-4">
                <h2 className="text-brand-luxury">Get in Touch</h2>
                <p className="text-gray-500">Visit us or drop a message to start planning.</p>
              </div>

              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-pink-50 flex items-center justify-center shrink-0">
                    <Phone className="text-pink-500" />
                  </div>
                  <div>
                    <h4 className="text-brand-luxury font-bold">Call / WhatsApp</h4>
                    <p className="text-gray-500">{BUSINESS_DETAILS.whatsapp}</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center shrink-0">
                    <Star className="text-purple-500" />
                  </div>
                  <div>
                    <h4 className="text-brand-luxury font-bold">Location</h4>
                    <p className="text-gray-500">{BUSINESS_DETAILS.location}</p>
                  </div>
                </div>
              </div>

              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <input type="text" placeholder="Your Name" className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-pink-500/20" />
                  <input type="tel" placeholder="Phone Number" className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-pink-500/20" />
                </div>
                <select className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-pink-500/20 appearance-none">
                  <option>Select Service</option>
                  {services.map(s => <option key={s.id}>{s.title}</option>)}
                </select>
                <textarea placeholder="Message" rows={4} className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-pink-500/20" />
                <button type="submit" className="w-full py-5 rounded-xl bg-brand-luxury text-white font-bold hover:bg-brand-luxury/90 transition-all">
                  Send Message
                </button>
              </form>
            </div>

            <div className="rounded-[40px] overflow-hidden shadow-2xl h-[400px] lg:h-full">
              <iframe
                src={BUSINESS_DETAILS.googleMaps}
                width="100%"
                height="100%"
                style={{border: 0}}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
