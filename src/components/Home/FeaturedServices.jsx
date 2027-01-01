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
  const featured = [
    "Web Developement",
    "Mobile App Developement",
    "UI/UX Design",
    "AI & Automation",
    "Cloud Computing",
    "Custom Software Developement",
  ];

  const featuredServices = servicedatas.filter((service) =>
    featured.includes(service.name),
  );

  return (
    <section className="bg-white py-10 px-4 sm:py-12 sm:px-6 lg:py-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <span className="text-yellow-600 font-semibold uppercase tracking-wider text-xs sm:text-sm">
            What We Offer
          </span>

          <h2 className="text-2xl sm:text-4xl font-bold mt-3">
            Our Featured <span className="text-yellow-600">Services</span>
          </h2>

          <p className="text-gray-600 text-sm sm:text-base mt-4 leading-7">
            Discover our technology services designed to help businesses
            innovate, improve efficiency, and achieve their digital goals.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
          {featuredServices
            .map((service, index) => {
              const Icon = iconMap[service.icon] || Code;

              return (
                <div
                  key={service.id}
                  className={`group flex-col h-full bg-yellow-50 border border-yellow-200 rounded-2xl p-5 sm:p-6 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 ${
                    index >= 1 ? "hidden sm:flex" : "flex"
                  }`}
                >
                  {/* Icon */}
                  <div className="bg-yellow-400 text-black w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center mb-5 group-hover:bg-yellow-500 transition-colors duration-300">
                    <Icon size={28} />
                  </div>

                  {/* Service Title */}
                  <h3 className="text-lg sm:text-xl font-bold mb-3">
                    {service.name}
                  </h3>

                  {/* Service Description */}
                  <p className="text-gray-600 text-sm leading-7 mb-5 flex-grow">
                    {service.description}
                  </p>

                  {/* Learn More */}
                  <Link
                    to={`/services/${service.id}`}
                    className="inline-flex items-center gap-2 text-yellow-700 text-sm sm:text-base font-semibold hover:text-yellow-900 transition mt-auto"
                  >
                    Learn More
                    <ArrowRight
                      size={17}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </div>
              );
            })
            .slice(0, 4)}
        </div>

        {/* View All Services Button */}
        <div className="text-center mt-10 sm:mt-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 bg-yellow-400 text-black px-6 py-3 sm:px-7 sm:py-3 rounded-lg text-sm sm:text-base font-semibold hover:bg-yellow-300 hover:shadow-md transition-all duration-300"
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
