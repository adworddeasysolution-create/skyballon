import {Phone, Mail, MapPin, Instagram, Facebook} from 'lucide-react';
import {BUSINESS_DETAILS} from '../constants';
import {useEffect, useState} from 'react';

interface Service {
  id: string;
  title: string;
  slug: string;
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    fetch('/api/services')
      .then(res => res.json())
      .then(data => setServices(data.slice(0, 5)))
      .catch(err => console.error(err));
  }, []);

  return (
    <footer className="bg-brand-luxury text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <h3 className="text-white text-[24px]">Sky Pop Balloon</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium and luxury balloon decorations in Jaipur. We bring your celebrations to life with creativity and elegance.
            </p>
            <div className="flex gap-4">
              <a href={BUSINESS_DETAILS.instagram} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-pink/50 transition-colors">
                <Instagram size={20} />
              </a>
              <a href={BUSINESS_DETAILS.facebook} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-pink/50 transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-[18px] font-bold text-brand-pink">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="/" className="text-sm text-gray-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="/#about" className="text-sm text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="/#gallery" className="text-sm text-gray-400 hover:text-white transition-colors">Gallery</a></li>
              <li><a href="/#faq" className="text-sm text-gray-400 hover:text-white transition-colors">FAQs</a></li>
              <li><a href="/login" className="text-sm text-gray-400 hover:text-white transition-colors">Admin Login</a></li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="space-y-6">
            <h4 className="text-[18px] font-bold text-brand-pink">Our Services</h4>
            <ul className="grid grid-cols-1 gap-4">
              {services.map((service) => (
                <li key={service.id}>
                  <a href={`/service/${service.slug}`} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-[18px] font-bold text-brand-pink">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-brand-pink mt-1" size={18} />
                <span className="text-sm text-gray-400">{BUSINESS_DETAILS.location}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-brand-pink" size={18} />
                <a href={`tel:${BUSINESS_DETAILS.whatsapp}`} className="text-sm text-gray-400 hover:text-white">
                  {BUSINESS_DETAILS.whatsapp}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-brand-pink" size={18} />
                <a href={`mailto:${BUSINESS_DETAILS.email}`} className="text-sm text-gray-400 hover:text-white">
                  {BUSINESS_DETAILS.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mt-12 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © {currentYear} Sky Pop Balloon Decoration . Credit - Deasy Solution
          </p>
          
        </div>
      </div>
    </footer>
  );
}
