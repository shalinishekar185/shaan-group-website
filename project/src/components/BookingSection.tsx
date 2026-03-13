import ContactForm from './ContactForm';

export default function BookingSection() {
  return (
    <section id="booking" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get Started Today
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose how you'd like to connect with us
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <ContactForm
            type="booking"
            title="Book a Visit"
            description="Schedule a property viewing at your convenience"
          />

          <ContactForm
            type="build_request"
            title="I Want to Build"
            description="Let's discuss your dream home or renovation project"
          />

          <ContactForm
            type="pre_register"
            title="Pre-Register"
            description="Be the first to know about new projects and offers"
          />
        </div>
      </div>
    </section>
  );
}
