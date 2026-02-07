import Link from 'next/link';

export const metadata = {
  title: 'Home | Aurora Solutions',
  description: 'Innovative digital solutions for modern businesses',
};

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 py-20 sm:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-slate-600 bg-clip-text text-transparent">
                Welcome to Aurora Solutions
              </h1>
              <p className="text-lg sm:text-xl text-gray-700 mb-6 leading-relaxed">
                In today's rapidly evolving digital landscape, businesses need more than just technology—they need strategic partners who understand their vision and can execute with precision. Aurora Solutions has been at the forefront of digital transformation since our founding, helping enterprises across diverse industries modernize their operations, enhance customer experiences, and unlock new revenue streams.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our holistic approach combines innovative technology, strategic consulting, and dedicated support to deliver solutions that drive measurable business impact. Whether you're looking to migrate to the cloud, implement AI-powered insights, or completely reimagine your digital infrastructure, we have the expertise and commitment to make it happen.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/services"
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full font-semibold hover:shadow-xl transition-shadow text-center"
                >
                  Explore Services
                </Link>
                <Link
                  href="/about"
                  className="px-8 py-4 bg-white border-2 border-blue-300 text-blue-600 rounded-full font-semibold hover:bg-blue-50 transition-colors text-center"
                >
                  Learn Our Story
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-full max-w-md h-96 rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-100 border-2 border-blue-200 flex items-center justify-center overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop" 
                  alt="Team collaboration" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-800">
              Why Choose Aurora Solutions?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              We stand out in the competitive digital solutions market because we combine deep technical expertise with a genuine commitment to understanding your business challenges and delivering customized solutions that create real value.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '🎨',
                title: 'Beautiful Design',
                description: 'Every project we undertake combines aesthetic excellence with functional brilliance. We believe that great design is not just visually appealing—it\'s intuitive, accessible, and enhances user engagement. Our design philosophy centers on creating experiences that users love.',
              },
              {
                icon: '💼',
                title: 'Professional Service',
                description: 'Our team consists of certified professionals with years of industry experience. We maintain the highest standards of professionalism in every interaction, ensuring clear communication, transparent processes, and reliable delivery. Your success is our success.',
              },
              {
                icon: '⚡',
                title: 'Fast & Reliable',
                description: 'Speed without sacrificing quality is our commitment. We implement agile methodologies to deliver results quickly while maintaining rigorous quality standards. Our infrastructure is built for reliability, ensuring your solutions perform flawlessly at scale.',
              },
              {
                icon: '🎯',
                title: 'Goal Focused',
                description: 'We don\'t just build solutions—we partner with you to achieve specific business objectives. Every strategy, every feature, every optimization is aligned with your goals. We measure success by the tangible impact we deliver to your bottom line.',
              },
              {
                icon: '🤝',
                title: 'Great Support',
                description: 'Our commitment doesn\'t end at launch. We provide comprehensive support, regular monitoring, and proactive maintenance. Our dedicated support team is available to ensure your solutions continue to deliver value long after implementation.',
              },
              {
                icon: '✓',
                title: 'Proven Results',
                description: 'With 500+ successful projects and a 98% client satisfaction rate, our track record speaks for itself. We\'ve helped businesses increase efficiency, reduce costs, and unlock new opportunities through strategic technology implementation.',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase/Portfolio Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-slate-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-800">
              Our Track Record
            </h2>
            <p className="text-lg text-gray-600 mb-6 max-w-3xl mx-auto leading-relaxed">
              With a strong presence in the global market, Aurora Solutions has established itself as a trusted partner for digital transformation. Our success is measured not just in projects delivered, but in the lasting relationships we build with our clients and the transformative impact we create in their organizations. We take pride in our consistent delivery of excellence across diverse industries and geographies.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { number: '500+', label: 'Projects Delivered', details: 'Successfully completed across all industries and company sizes' },
              { number: '150+', label: 'Team Members', details: 'Expert professionals with cutting-edge technical skills' },
              { number: '50+', label: 'Countries Served', details: 'Global presence with local market expertise' },
              { number: '98%', label: 'Client Satisfaction', details: 'Consistently delivering exceeding expectations' },
            ].map((stat, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-blue-100 text-center">
                <div className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <p className="text-gray-800 font-semibold mb-2">{stat.label}</p>
                <p className="text-sm text-gray-600">{stat.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-800">
              Comprehensive Solutions for Every Challenge
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              We offer a complete spectrum of services designed to address complex business challenges and drive sustainable growth in the digital era.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Enterprise Solutions',
                description: 'Scalable, secure platforms built for large-scale operations. From cloud infrastructure to custom applications, we handle enterprise-level complexity. Our solutions are designed to grow with your business, supporting millions of transactions while maintaining performance and security. We leverage industry best practices and enterprise architecture patterns to ensure your systems are robust, maintainable, and future-proof.',
                icon: '🏢',
              },
              {
                title: 'Digital Transformation',
                description: 'Modernize your legacy systems with cutting-edge technology. We guide you through every step of your digital journey, from assessment and planning to implementation and optimization. Our proven transformation methodology minimizes disruption while maximizing value, helping you capitalize on new opportunities and improve operational efficiency.',
                icon: '🚀',
              },
              {
                title: 'Analytics & Insights',
                description: 'Data-driven decision making with advanced analytics platforms. Turn raw data into actionable business intelligence that drives strategic decisions. We implement comprehensive analytics solutions, from data warehouse architecture to predictive modeling, enabling you to understand market trends and customer behavior with unprecedented clarity.',
                icon: '📊',
              },
              {
                title: 'Security & Compliance',
                description: 'Protect your business with enterprise-grade security solutions. Full compliance with industry standards and regulations including GDPR, HIPAA, and SOC 2. Our security-first approach integrates protection at every layer of your infrastructure, ensuring your data and systems remain secure against evolving threats.',
                icon: '🔒',
              },
            ].map((solution, index) => (
              <div key={index} className="p-8 rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50 border border-blue-100 hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">{solution.icon}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{solution.title}</h3>
                <p className="text-gray-600 leading-relaxed">{solution.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-slate-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-800">
              Success Stories from Our Partners
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Don't just take our word for it. Hear directly from the leaders and innovators who have partnered with Aurora Solutions to transform their businesses.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Chen',
                role: 'CEO, Tech Innovations',
                company: 'Financial Services - $500M Revenue',
                text: 'Aurora Solutions transformed our infrastructure and increased efficiency by 40%. Their expertise in cloud migration and system optimization was exceptional. What impressed us most was their proactive approach to problem-solving and their genuine investment in our long-term success. They didn\'t just deliver a project—they became a true technology partner.',
                avatar: '👩‍💼',
              },
              {
                name: 'Marcus Johnson',
                role: 'CTO, Digital Ventures',
                company: 'E-Commerce - $200M Revenue',
                text: 'Working with Aurora Solutions was a game-changer for our organization. They delivered complex solutions on time and within budget, while maintaining exceptional code quality. Their team\'s deep understanding of scalable architecture helped us handle a 300% traffic increase without performance degradation. Highly recommended.',
                avatar: '👨‍💼',
              },
              {
                name: 'Emma Taylor',
                role: 'Product Director, Global Corp',
                company: 'Healthcare Technology - $150M Revenue',
                text: 'The team brought strategic thinking and technical excellence to our digital transformation initiative. They didn\'t just implement systems—they helped us reimagine our business processes for the digital era. Their commitment to understanding our regulatory requirements and implementing compliance-first solutions was outstanding.',
                avatar: '👩‍🔬',
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-white shadow-lg border border-blue-100 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center mb-4">
                  <div className="text-4xl mr-4">{testimonial.avatar}</div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{testimonial.name}</h3>
                    <p className="text-sm text-blue-600">{testimonial.role}</p>
                    <p className="text-xs text-gray-500">{testimonial.company}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic mb-4">"{testimonial.text}"</p>
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-800">
              Serving Diverse Industries with Specialized Expertise
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Our deep industry experience spans multiple sectors, allowing us to bring best practices, compliance knowledge, and innovative solutions tailored to each industry's unique challenges and opportunities.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              'Finance',
              'Healthcare',
              'Retail',
              'Manufacturing',
              'Education',
              'Government',
            ].map((industry, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 text-center hover:shadow-lg transition-shadow"
              >
                <p className="font-semibold text-gray-800">{industry}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships/Technology Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-slate-50 to-indigo-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-800">
              Technology Partners & Innovation Stack
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              We strategically partner with leading technology providers to ensure we can deliver cutting-edge solutions. Our partnerships enable us to leverage the latest innovations while maintaining vendor independence to choose the best tools for your specific needs.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              'AWS',
              'Microsoft Azure',
              'Google Cloud',
              'MongoDB',
              'React',
              'Node.js',
              'Kubernetes',
              'Docker',
            ].map((tech, index) => (
              <div
                key={index}
                className="p-6 rounded-lg bg-white border border-blue-100 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <p className="font-semibold text-gray-700">{tech}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-800">
              Our Core Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Comprehensive service offerings designed to address every aspect of modern digital business requirements, from initial strategy through ongoing optimization and support.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: '💻',
                title: 'Web Development',
                description: 'Modern, scalable web applications for the digital age. We build responsive, performant platforms that engage users and drive conversions.',
              },
              {
                icon: '📱',
                title: 'Mobile Solutions',
                description: 'Native and cross-platform mobile applications. From iOS to Android to progressive web apps, we create experiences that users love.',
              },
              {
                icon: '🔐',
                title: 'Cybersecurity',
                description: 'Comprehensive security and compliance solutions. We protect your digital assets with enterprise-grade security practices and threat intelligence.',
              },
              {
                icon: '📈',
                title: 'Business Intelligence',
                description: 'Data analytics and insights for better decisions. Transform your data into actionable intelligence that drives strategic decision-making.',
              },
              {
                icon: '☁️',
                title: 'Cloud Services',
                description: 'Migration and management of cloud infrastructure. We help you leverage cloud computing to improve agility and reduce operational costs.',
              },
              {
                icon: '🤖',
                title: 'AI & Machine Learning',
                description: 'Intelligent solutions powered by advanced algorithms. From predictive analytics to automation, we harness AI to create competitive advantages.',
              },
            ].map((service, index) => (
              <div key={index} className="p-6 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/services"
              className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full font-bold hover:shadow-lg transition-shadow"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-blue-600 via-indigo-600 to-slate-600">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Ready to Transform Your Business?
              </h2>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Let's discuss how Aurora Solutions can help you achieve your goals with cutting-edge technology and expert guidance. Whether you're looking to modernize your infrastructure, improve operational efficiency, or launch innovative new products, we have the expertise and commitment to make it happen.
              </p>
              <p className="text-lg text-white/80 mb-8 leading-relaxed">
                Our team of specialists is ready to understand your unique challenges and create a customized roadmap for success. With Aurora Solutions as your technology partner, you'll have access to world-class expertise, proven methodologies, and unwavering commitment to your success.
              </p>
              <Link
                href="/checkout"
                className="inline-block px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg hover:shadow-xl transition-shadow"
              >
                Get Started Today
              </Link>
            </div>
            <div className="flex justify-center">
              <div className="w-full max-w-md h-96 rounded-2xl bg-white/10 border-2 border-white/30 flex items-center justify-center overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop" 
                  alt="Digital transformation" 
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
