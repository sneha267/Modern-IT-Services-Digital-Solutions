import { Target, Lightbulb, Rocket } from "lucide-react";

const AboutPreview = () => {
  return (
    <section className="bg-yellow-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-yellow-600 font-semibold uppercase tracking-wider text-sm">
            About Our Company
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold mt-3">
            Turning Technology Into
            <span className="text-yellow-600"> Opportunities</span>
          </h2>

          <p className="text-gray-600 mt-5 leading-7">
            We are a technology-driven company focused on delivering innovative
            digital solutions. We help businesses simplify complex challenges
            through modern technology, creative thinking, and reliable software
            solutions.
          </p>
        </div>

        {/* Three Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Mission */}
          <div className="bg-white p-8 rounded-2xl border border-yellow-200 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
            <div className="bg-yellow-100 text-yellow-700 w-14 h-14 rounded-xl flex items-center justify-center mb-5">
              <Target size={28} />
            </div>

            <h3 className="text-xl font-bold mb-3">Our Mission</h3>

            <p className="text-gray-600 leading-7">
              To provide effective and reliable technology solutions that help
              businesses achieve their goals and grow confidently in the digital
              world.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white p-8 rounded-2xl border border-yellow-200 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
            <div className="bg-yellow-100 text-yellow-700 w-14 h-14 rounded-xl flex items-center justify-center mb-5">
              <Lightbulb size={28} />
            </div>

            <h3 className="text-xl font-bold mb-3">Our Vision</h3>

            <p className="text-gray-600 leading-7">
              To become a trusted technology partner by creating meaningful
              digital experiences and embracing continuous innovation.
            </p>
          </div>

          {/* Approach */}
          <div className="bg-white p-8 rounded-2xl border border-yellow-200 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
            <div className="bg-yellow-100 text-yellow-700 w-14 h-14 rounded-xl flex items-center justify-center mb-5">
              <Rocket size={28} />
            </div>

            <h3 className="text-xl font-bold mb-3">Our Approach</h3>

            <p className="text-gray-600 leading-7">
              We combine creativity, technical expertise, and customer-focused
              thinking to deliver solutions designed around real business needs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
