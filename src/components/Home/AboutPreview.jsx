import { Target, Lightbulb, Rocket } from "lucide-react";

const aboutItems = [
  {
    id: 1,
    icon: Target,
    title: "Our Mission",
    description:
      "Delivering reliable technology solutions that help businesses grow.",
    fullDescription:
      "To provide effective and reliable technology solutions that help businesses achieve their goals and grow confidently in the digital world.",
  },
  {
    id: 2,
    icon: Lightbulb,
    title: "Our Vision",
    description: "Creating meaningful digital experiences through innovation.",
    fullDescription:
      "To become a trusted technology partner by creating meaningful digital experiences and embracing continuous innovation.",
  },
  {
    id: 3,
    icon: Rocket,
    title: "Our Approach",
    description:
      "Combining creativity and expertise to solve business challenges.",
    fullDescription:
      "We combine creativity, technical expertise, and customer-focused thinking to deliver solutions designed around real business needs.",
  },
];

const AboutPreview = () => {
  return (
    <section className="bg-yellow-50 py-4 px-3 sm:py-15 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-14">
          <span className="text-yellow-600 font-semibold uppercase tracking-wider text-xs sm:text-sm">
            About Our Company
          </span>

          <h2 className="text-2xl sm:text-4xl font-bold mt-2">
            Turning Technology Into
            <span className="text-yellow-600"> Opportunities</span>
          </h2>

          <p className="text-gray-600 text-sm sm:text-base mt-3 sm:mt-5 leading-6 sm:leading-7">
            We are a technology-driven company focused on delivering innovative
            digital solutions that help businesses grow.
          </p>
        </div>

        {/* Mobile Compact Layout */}
        <div className="flex flex-col gap-2.5 md:hidden">
          {aboutItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="bg-white border border-yellow-200 rounded-xl px-3 py-3 flex items-center gap-3"
              >
                <div className="bg-yellow-100 text-yellow-700 w-10 h-10 shrink-0 rounded-lg flex items-center justify-center">
                  <Icon size={21} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-xs leading-5 mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:grid md:grid-cols-3 gap-5 sm:gap-8">
          {aboutItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="bg-white p-8 rounded-2xl border border-yellow-200 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300"
              >
                <div className="bg-yellow-100 text-yellow-700 w-14 h-14 rounded-xl flex items-center justify-center mb-5">
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-bold mb-3">{item.title}</h3>

                <p className="text-gray-600 leading-7">
                  {item.fullDescription}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
