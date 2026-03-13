import { Download } from 'lucide-react';

const properties = [
  {
    image: 'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Luxury 4 BHK Villa',
    location: 'Bangalore',
    price: '₹2.5 - 3.2 Cr',
    area: '3200 sq.ft'
  },
  {
    image: 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Premium 3 BHK Apartment',
    location: 'Mysore',
    price: '₹85 - 95 Lakhs',
    area: '1850 sq.ft'
  },
  {
    image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Modern 4 BHK Penthouse',
    location: 'Mangalore',
    price: '₹1.8 - 2.2 Cr',
    area: '2800 sq.ft'
  },
  {
    image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Elite 3 BHK Residence',
    location: 'Hubli',
    price: '₹75 - 88 Lakhs',
    area: '1650 sq.ft'
  },
  {
    image: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Luxury 4 BHK Duplex',
    location: 'Belgaum',
    price: '₹1.5 - 1.9 Cr',
    area: '3000 sq.ft'
  },
  {
    image: 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Premium 3 BHK Villa',
    location: 'Udupi',
    price: '₹95 Lakhs - 1.1 Cr',
    area: '2000 sq.ft'
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Premium Properties
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Explore our collection of luxury homes across Karnataka
          </p>
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
            <Download className="w-5 h-5" />
            Download Brochure
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-gray-900">
                  {property.area}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {property.title}
                </h3>
                <p className="text-gray-600 mb-4">{property.location}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-900">
                    {property.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
