import { Phone, Mail, MessageCircle, Instagram, MapPin, Building2 } from 'lucide-react';

export default function Footer() {
  const contactInfo = [
    {
      icon: Phone,
      label: 'Call Us',
      value: '1234567891',
      href: 'tel:1234567891'
    },
    {
      icon: Mail,
      label: 'Email Us',
      value: 'shaanshreegroup17@gmail.com',
      href: 'mailto:shaanshreegroup17@gmail.com'
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: 'Chat with us',
      href: 'https://wa.me/911234567891'
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: '@shaangroups',
      href: 'https://instagram.com/shaangroups'
    }
  ];

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Building2 className="w-10 h-10" />
              <h3 className="text-3xl font-bold">SHAAN GROUPS</h3>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
              Building dreams across Karnataka with luxury apartments, ready-to-move homes, and custom construction services. Your trusted partner in real estate excellence.
            </p>
            <div className="flex items-start gap-2 text-gray-400">
              <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
              <span>Serving across Karnataka - Bangalore, Mysore, Mangalore, Hubli, and more</span>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-gray-400 hover:text-white transition-colors">Our Services</a>
              </li>
              <li>
                <a href="#gallery" className="text-gray-400 hover:text-white transition-colors">Properties</a>
              </li>
              <li>
                <a href="#booking" className="text-gray-400 hover:text-white transition-colors">Book Now</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
            <div className="space-y-4">
              {contactInfo.map((contact, index) => (
                <a
                  key={index}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors group"
                >
                  <contact.icon className="w-5 h-5 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="text-sm">
                    <div className="font-medium text-white">{contact.label}</div>
                    <div>{contact.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Shaan Groups. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
