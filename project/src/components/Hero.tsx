import { Building2 } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative h-screen">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      <div className="relative h-full flex flex-col items-center justify-center text-white px-4">
        <div className="flex items-center gap-3 mb-6">
          <Building2 className="w-12 h-12" />
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">SHAAN GROUPS</h1>
        </div>

        <p className="text-xl md:text-2xl font-light mb-4 text-center max-w-2xl">
          Building Dreams Across Karnataka
        </p>

        <p className="text-base md:text-lg text-gray-200 mb-12 text-center max-w-3xl leading-relaxed">
          Luxury Apartments • Custom Homes • Renovations
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={() => scrollToSection('booking')}
            className="px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
          >
            Book Now
          </button>
          <button
            onClick={() => scrollToSection('services')}
            className="px-8 py-4 bg-transparent text-white font-semibold rounded-lg border-2 border-white hover:bg-white hover:text-gray-900 transition-all transform hover:scale-105"
          >
            Explore Services
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white rounded-full" />
        </div>
      </div>
    </div>
  );
}
