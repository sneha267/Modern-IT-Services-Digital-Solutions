import { Link } from "react-router-dom";
import { ArrowRight, Code, Smartphone, Palette, Bot } from "lucide-react";
import { servicedatas } from "../../data/servicedata.js";

const iconMap = {
  code: Code,
  smartphone: Smartphone,
  palette: Palette,
  bot: Bot,
};

const FeaturedServices = () => {
  // Select four services to display on the Home page
  const featured = [
    "Web Development",
    "Mobile App Development",
    "UI/UX Design",
    "AI & Automation",
  ];

  const featuredServices = servicedatas.filter((service) =>
    featured.includes(service.name),
  );

  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-yellow-600 font-semibold uppercase tracking-wider text-sm">
            What We Offer
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold mt-3">
            Our Featured <span className="text-yellow-600">Services</span>
          </h2>

          <p className="text-gray-600 mt-5 leading-7">
            Discover our technology services designed to help businesses
            innovate, improve efficiency, and achieve their digital goals.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {featuredServices.map((service) => {
            const Icon = iconMap[service.icon] || Code;

            return (
              <div
                key={service.id}
                className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="bg-yellow-400 text-black w-14 h-14 rounded-xl flex items-center justify-center mb-5">
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-bold mb-3">{service.name}</h3>

                <p className="text-gray-600 text-sm leading-7 mb-5">
                  {service.description}
                </p>

                <Link
                  to={`/services/${service.id}`}
                  className="inline-flex items-center gap-2 text-yellow-700 font-semibold hover:text-yellow-900 transition"
                >
                  Learn More
                  <ArrowRight size={17} />
                </Link>
              </div>
            );
          })}
        </div>

        {/* View All Services */}
        <div className="text-center mt-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 bg-yellow-400 text-black px-7 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
          >
            View All Services
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;
