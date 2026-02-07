export const metadata = {
  title: 'Services | Aurora Solutions',
  description: 'Explore our comprehensive digital solutions and professional services',
};

export default function Services() {
  const services = [
    {
      id: 1,
      icon: '🎨',
      title: 'Design Studio',
      description: 'Custom logo design, brand identity, and visual assets that capture your unique essence.',
      price: 'Starting at $299',
      color: 'from-blue-400 to-indigo-400',
    },
    {
      id: 2,
      icon: '💻',
      title: 'Web Development',
      description: 'Beautiful, responsive websites built with modern technologies and best practices.',
      price: 'Starting at $499',
      color: 'from-blue-400 to-purple-400',
    },
    {
      id: 3,
      icon: '📱',
      title: 'App Development',
      description: 'Native and cross-platform mobile apps that delight users with intuitive interfaces.',
      price: 'Starting at $1999',
      color: 'from-indigo-400 to-blue-400',
    },
    {
      id: 4,
      icon: '✍️',
      title: 'Content Creation',
      description: 'Engaging blog posts, social media content, and copywriting that resonates with your audience.',
      price: 'Starting at $149',
      color: 'from-cyan-400 to-blue-400',
    },
    {
      id: 5,
      icon: '📊',
      title: 'Marketing Strategy',
      description: 'Data-driven marketing strategies to grow your brand and reach your target audience.',
      price: 'Starting at $799',
      color: 'from-blue-400 to-slate-400',
    },
    {
      id: 6,
      icon: '🎬',
      title: 'Video Production',
      description: 'Professional video creation for promotions, tutorials, and social media campaigns.',
      price: 'Starting at $999',
      color: 'from-green-400 to-cyan-400',
    },
  ];

  return (
    <main className="flex flex-col min-h-screen bg-white">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 py-20 sm:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Our Services
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Discover our comprehensive suite of services designed to drive growth and innovation.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow border border-blue-100 hover:border-blue-300 group"
              >
                {/* Header with gradient background */}
                <div className={`bg-gradient-to-br ${service.color} p-8 text-white text-center relative overflow-hidden`}>
                  {/* Decorative circle */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0 rounded-full bg-white/20 transform group-hover:scale-110 transition-transform"></div>
                  </div>
                  <div className="relative z-10">
                    <div className="text-6xl mb-4">{service.icon}</div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 bg-white">
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <span className="font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                      {service.price}
                    </span>
                    <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full font-medium hover:shadow-lg transition-shadow text-sm">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Why Our Services Stand Out
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Expert Team',
                description: 'Our talented professionals bring years of experience and passion to every project.',
                icon: '👥',
              },
              {
                title: 'Quality First',
                description: 'We never compromise on quality. Every detail is crafted with care and precision.',
                icon: '⭐',
              },
              {
                title: 'Fast Delivery',
                description: 'Quick turnaround times without sacrificing the quality of our work.',
                icon: '⚡',
              },
              {
                title: 'Client Support',
                description: 'Dedicated support throughout your project journey and beyond.',
                icon: '🤝',
              },
              {
                title: 'Custom Solutions',
                description: 'Tailored services that fit your unique needs and budget perfectly.',
                icon: '🎯',
              },
              {
                title: 'Future Ready',
                description: 'We stay updated with the latest trends and technologies in the industry.',
                icon: '🚀',
              },
            ].map((item, index) => (
              <div key={index} className="p-6 bg-white rounded-xl border border-blue-100 hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-blue-600 via-indigo-600 to-slate-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-white/90 mb-8">
            Let's work together to create something amazing. Contact us today for a free consultation.
          </p>
          <button className="px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg hover:shadow-xl transition-shadow">
            Request a Quote
          </button>
        </div>
      </section>
    </main>
  );
}
