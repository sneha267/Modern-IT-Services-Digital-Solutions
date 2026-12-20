import { ShieldCheck, Lightbulb, Users, TrendingUp } from "lucide-react";

const reasons = [
  {
    id: 1,
    icon: ShieldCheck,
    title: "Quality Solutions",
    description:
      "We focus on delivering reliable, efficient, and well-tested digital solutions that meet business requirements.",
  },
  {
    id: 2,
    icon: Lightbulb,
    title: "Modern Technology",
    description:
      "We use modern tools and technologies to build innovative solutions that keep businesses ready for the future.",
  },
  {
    id: 3,
    icon: Users,
    title: "Customer Focus",
    description:
      "We understand your goals and work closely with you to create solutions that match your needs.",
  },
  {
    id: 4,
    icon: TrendingUp,
    title: "Scalable Solutions",
    description:
      "Our solutions are designed to grow with your business and adapt to changing requirements.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-yellow-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-yellow-600 font-semibold uppercase tracking-wider text-sm">
            Why Work With Us
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold mt-3">
            Why Choose <span className="text-yellow-600">Us?</span>
          </h2>

          <p className="text-gray-600 mt-5 leading-7">
            We combine technical expertise, creative thinking, and
            customer-focused solutions to help businesses succeed in an evolving
            digital world.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <div
                key={reason.id}
                className="bg-white p-7 rounded-2xl border border-yellow-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="bg-yellow-100 text-yellow-700 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-bold mb-3">{reason.title}</h3>

                <p className="text-gray-600 leading-7 text-sm">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
