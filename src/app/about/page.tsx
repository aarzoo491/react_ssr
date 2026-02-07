export const metadata = {
  title: 'About | Aurora Solutions',
  description: 'Learn about Aurora Solutions and our mission',
};

export default function About() {
  return (
    <main className="flex flex-col min-h-screen bg-white">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 py-20 sm:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            About Aurora Solutions
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            A forward-thinking company dedicated to delivering exceptional digital solutions.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              Aurora Solutions was founded in 2020 by a team of experienced professionals committed to transforming businesses through innovative technology. What began as a specialized consulting firm has evolved into a comprehensive digital solutions provider serving enterprise clients worldwide.
            </p>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              Our mission is rooted in the belief that every business deserves access to world-class digital tools and expertise. We partner closely with our clients to understand their unique challenges and deliver customized solutions that drive measurable results.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Today, Aurora Solutions is recognized as a trusted partner for digital transformation. We continue to push boundaries, invest in emerging technologies, and set new standards for service excellence in our industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-16">
            {/* Mission */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To empower businesses with innovative digital solutions and expert guidance. We are committed to helping our clients achieve their goals and stay ahead in a rapidly evolving digital landscape.
              </p>
            </div>

            {/* Vision */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50 border border-blue-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To be the leading provider of digital solutions trusted by businesses globally. A future where technology and human expertise combine to create unprecedented value.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="my-16">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">Our Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: '★', value: 'Integrity', desc: 'Honesty and transparency in all our dealings.' },
                { icon: '🎨', value: 'Innovation', desc: 'We embrace new ideas and push boundaries.' },
                { icon: '⭐', value: 'Excellence', desc: 'Commitment to quality in everything we do.' },
                { icon: '🌱', value: 'Growth', desc: 'Continuous learning and improvement mindset.' },
                { icon: '🌍', value: 'Responsibility', desc: 'We care for our communities and environment.' },
                { icon: '🤝', value: 'Collaboration', desc: 'Success through teamwork and partnerships.' },
              ].map((val, idx) => (
                <div key={idx} className="p-6 rounded-xl bg-white border-2 border-blue-100 text-center hover:shadow-lg transition-shadow">
                  <div className="text-4xl mb-3">{val.icon}</div>
                  <h4 className="font-bold text-lg text-gray-800 mb-2">{val.value}</h4>
                  <p className="text-gray-600 text-sm">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-slate-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-16 text-gray-800">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Luna Park',
                role: 'Founder & CEO',
                bio: 'Visionary leader with 20+ years in technology and business strategy. Luna leads Aurora Solutions with a focus on innovation and client success.',
                avatar: '👩‍💼',
                color: 'from-blue-50 to-indigo-50',
              },
              {
                name: 'Alex Rivera',
                role: 'Chief Technology Officer',
                bio: 'Expert in cloud architecture and system design with extensive enterprise experience. Alex drives our technical innovation and infrastructure excellence.',
                avatar: '👨‍🔬',
                color: 'from-slate-50 to-blue-50',
              },
              {
                name: 'Sophie Anderson',
                role: 'Chief Operations Officer',
                bio: 'Experienced in scaling organizations and delivering complex projects. Sophie ensures exceptional service delivery and operational efficiency.',
                avatar: '👩‍💼',
                color: 'from-indigo-50 to-slate-50',
              },
            ].map((member, index) => (
              <div
                key={index}
                className={`p-8 rounded-2xl bg-gradient-to-br ${member.color} border border-blue-100 text-center hover:shadow-lg transition-shadow`}
              >
                <div className="text-6xl mb-4">{member.avatar}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{member.name}</h3>
                <p className="text-purple-600 font-semibold mb-4">{member.role}</p>
                <p className="text-gray-600 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '500+', label: 'Projects Completed' },
              { number: '150+', label: 'Team Members' },
              { number: '50+', label: 'Countries Served' },
              { number: '98%', label: 'Client Satisfaction' },
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <p className="text-gray-600 font-medium mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
