import { Building, Home, Hammer } from 'lucide-react';

const services = [
  {
    icon: Building,
    title: 'Luxury Apartments',
    description: '3 & 4 BHK luxury apartments across Karnataka with premium amenities and modern design.',
    features: ['Prime Locations', 'Modern Architecture', 'Premium Finishes', 'State-of-art Facilities']
  },
  {
    icon: Home,
    title: 'Ready-to-Move Homes',
    description: 'Completely constructed houses ready for immediate possession at reasonable prices.',
    features: ['Move-in Ready', 'Quality Construction', 'Affordable Pricing', 'Verified Properties']
  },
  {
    icon: Hammer,
    title: 'Custom Build & Renovation',
    description: 'Build your dream house from scratch or renovate your existing home as per your needs.',
    features: ['Custom Design', 'Expert Renovation', 'Quality Materials', 'Timely Delivery']
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive real estate solutions tailored to your needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-gray-50 hover:bg-gray-900 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
            >
              <div className="w-16 h-16 bg-gray-900 group-hover:bg-white rounded-xl flex items-center justify-center mb-6 transition-colors">
                <service.icon className="w-8 h-8 text-white group-hover:text-gray-900 transition-colors" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 group-hover:text-white mb-4 transition-colors">
                {service.title}
              </h3>

              <p className="text-gray-600 group-hover:text-gray-300 mb-6 leading-relaxed transition-colors">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-700 group-hover:text-gray-200 transition-colors">
                    <span className="w-1.5 h-1.5 bg-gray-900 group-hover:bg-white rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
