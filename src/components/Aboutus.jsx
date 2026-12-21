import {useNavigate} from "react-router-dom"
const Aboutus = () => {
    const navigate = useNavigate();
  const values = [
    {
      icon: "✦",
      title: "Innovation",
      description: "Always exploring better ways to solve problems.",
    },
    {
      icon: "✓",
      title: "Quality",
      description: "Delivering reliable and high-performing solutions.",
    },
    {
      icon: "◇",
      title: "Integrity",
      description: "Building relationships through transparency and trust.",
    },
    {
      icon: "♧",
      title: "Collaboration",
      description: "Working together to achieve shared goals.",
    },
    {
      icon: "↗",
      title: "Growth",
      description: "Continuously learning and improving.",
    },
  ];

  const achievements = [
    {
      number: "50+",
      title: "Projects Completed",
      desc: "Digital solutions across industries.",
    },
    {
      number: "30+",
      title: "Happy Clients",
      desc: "Long-term relationships built on trust.",
    },
    {
      number: "10+",
      title: "Technology Experts",
      desc: "Passionate minds driving innovation.",
    },
    {
      number: "5+",
      title: "Years Experience",
      desc: "Delivering modern technology solutions.",
    },
  ];

  const team = [
    { name: "Sophia Williams", role: "UI/UX Designer", initials: "SW" },
    { name: "Daniel Smith", role: "Full Stack Developer", initials: "DS" },
    { name: "Emma Johnson", role: "Project Manager", initials: "EJ" },
    { name: "Alex Morgan", role: "CEO & Founder", initials: "AM" },
  ];

  const process = [
    {
      number: "01",
      title: "Discovery & Planning",
      description:
        "We understand your business goals, requirements, target audience, and project expectations.",
      icon: "⌕",
    },
    {
      number: "02",
      title: "Design & Strategy",
      description:
        "We create wireframes, UI designs, and a clear development strategy for your product.",
      icon: "✧",
    },
    {
      number: "03",
      title: "Development & Testing",
      description:
        "We transform designs into functional solutions while ensuring performance and quality.",
      icon: "⌘",
    },
    {
      number: "04",
      title: "Launch & Support",
      description:
        "We deploy the final product, monitor performance, and provide ongoing support.",
      icon: "↗",
    },
  ];

  return (
    <div className="bg-[#faf9f6] text-gray-800 overflow-hidden">
      {/* HERO / COMPANY OVERVIEW */}
      <section className="px-5 md:px-10 lg:px-16 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-sm font-semibold tracking-widest uppercase text-yellow-600 bg-yellow-100 px-4 py-2 rounded-full mb-5">
              Who We Are
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Building Digital
              <span className="text-yellow-500"> Experiences </span>
              That Matter.
            </h1>

            <p className="text-gray-600 leading-8 text-base md:text-lg">
              We are a modern IT services and digital solutions company
              dedicated to helping businesses transform their ideas into
              innovative digital experiences.
            </p>

            <p className="text-gray-600 leading-8 mt-4">
              We specialize in modern web development, custom software
              solutions, UI/UX design, and digital transformation services. Our
              focus is on innovation, quality, and customer satisfaction.
            </p>

            <p className="text-gray-700 font-semibold leading-8 mt-5 border-l-4 border-yellow-400 pl-4">
              Technology is more than just code — it's a powerful tool for
              creating opportunities, improving experiences, and building the
              future.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -top-5 -right-5 w-32 h-32 bg-yellow-300/40 rounded-full blur-2xl" />

            <img
              src="https://blog.leena.ai/wp-content/uploads/2021/12/Employee-onboarding-09.png"
              alt="Team collaboration"
              className="relative w-full h-[320px] md:h-[440px] object-cover rounded-3xl shadow-xl"
            />

            <div className="absolute -bottom-6 -left-4 md:-left-8 bg-white shadow-xl rounded-2xl p-5 md:p-6">
              <h3 className="text-3xl font-bold text-yellow-500">50+</h3>
              <p className="text-sm text-gray-600 font-medium">
                Projects Completed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="bg-gray-900 text-white px-5 md:px-10 lg:px-16 py-16 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-yellow-400 uppercase tracking-widest text-sm font-semibold">
              Our Purpose
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Mission & Vision
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-7">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition duration-300">
              <div className="w-14 h-14 flex items-center justify-center bg-yellow-400 text-gray-900 text-2xl rounded-xl mb-6">
                ◎
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-300 leading-8">
                To deliver innovative and reliable digital solutions that help
                businesses simplify operations, improve productivity, and
                achieve their goals. We combine creativity, technology, and
                expertise to create meaningful digital experiences.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition duration-300">
              <div className="w-14 h-14 flex items-center justify-center bg-yellow-400 text-gray-900 text-2xl rounded-xl mb-6">
                ◈
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-300 leading-8">
                To become a trusted technology partner for businesses worldwide
                by embracing innovation, adopting emerging technologies, and
                building digital solutions that shape a smarter and more
                connected future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="px-5 md:px-10 lg:px-16 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-yellow-600 uppercase tracking-widest text-sm font-semibold">
              What Drives Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Our Core Values
            </h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              The principles that guide our work, relationships, and commitment
              to delivering excellence.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-yellow-100 text-yellow-700 text-2xl rounded-xl mb-5">
                  {value.icon}
                </div>
                <h3 className="text-lg font-bold mb-3">{value.title}</h3>
                <p className="text-sm text-gray-500 leading-7">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="bg-[#f1eee5] px-5 md:px-10 lg:px-16 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-yellow-700 uppercase tracking-widest text-sm font-semibold">
              Our Achievements
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Our Achievements Speak for Themselves
            </h2>
            <p className="text-gray-600 mt-4">
              Every milestone represents our commitment to innovation, quality,
              and delivering value to our clients.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-7">
            {achievements.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-5 md:p-8 text-center shadow-sm hover:shadow-lg transition duration-300"
              >
                <h3 className="text-3xl md:text-5xl font-extrabold text-yellow-500 mb-3">
                  {item.number}
                </h3>
                <h4 className="font-bold text-sm md:text-lg mb-2">
                  {item.title}
                </h4>
                <p className="text-xs md:text-sm text-gray-500 leading-6">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM MEMBERS */}
      <section className="px-5 md:px-10 lg:px-16 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-yellow-600 uppercase tracking-widest text-sm font-semibold">
              The People Behind Our Work
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Meet Our Team
            </h2>
            <p className="text-gray-500 mt-4">
              A passionate team working together to turn ideas into reality.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition duration-300"
              >
                <div className="h-52 bg-gradient-to-br from-yellow-100 to-orange-100 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-white border-4 border-white shadow-lg flex items-center justify-center text-3xl font-bold text-yellow-600 group-hover:scale-110 transition duration-300">
                    {member.initials}
                  </div>
                </div>

                <div className="p-6 text-center">
                  <h3 className="text-lg font-bold">{member.name}</h3>
                  <p className="text-yellow-600 text-sm font-medium mt-2">
                    {member.role}
                  </p>
                  <div className="w-10 h-1 bg-yellow-400 mx-auto mt-4 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKING PROCESS */}
      <section className="bg-gray-900 text-white px-5 md:px-10 lg:px-16 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-yellow-400 uppercase tracking-widest text-sm font-semibold">
              How We Work
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Our Working Process
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              From the initial idea to final deployment, we follow a structured
              process to deliver quality solutions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, index) => (
              <div
                key={index}
                className="relative bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/10 hover:-translate-y-2 transition duration-300"
              >
                <div className="flex items-center justify-between mb-7">
                  <span className="text-4xl font-extrabold text-yellow-400">
                    {step.number}
                  </span>
                  <span className="text-3xl text-yellow-400">{step.icon}</span>
                </div>

                <h3 className="text-lg font-bold mb-4">{step.title}</h3>

                <p className="text-gray-400 text-sm leading-7">
                  {step.description}
                </p>

                {index !== 3 && (
                  <div className="hidden lg:block absolute top-12 -right-4 text-yellow-400 text-xl z-10">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 md:px-10 lg:px-16 py-20">
        <div className="max-w-7xl mx-auto bg-yellow-400 rounded-3xl p-8 md:p-16 text-center shadow-lg">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
            Let's Build Something Amazing Together.
          </h2>

          <p className="text-gray-800 mt-5 max-w-2xl mx-auto leading-7">
            Have an idea or a business challenge? Let's discuss how technology
            can help you achieve your goals.
          </p>

          <button
            onClick={() => navigate("/contact")}
            className="mt-8 bg-gray-900 text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 hover:scale-105 transition duration-300 shadow-md"
          >
            Get in Touch →
          </button>
        </div>
      </section>
    </div>
  );
};

export default Aboutus;
