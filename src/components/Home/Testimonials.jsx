import { Star, MessageSquareQuote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Client Name 1",
    role: "Business Owner",
    review:
      "The team understood our requirements and delivered a solution that matched our business needs. The overall experience was smooth and professional.",
    rating: 5,
  },
  {
    id: 2,
    name: "Client Name 2",
    role: "Startup Founder",
    review:
      "Their approach to development and communication made the entire project process easier. We appreciated their attention to detail.",
    rating: 5,
  },
  {
    id: 3,
    name: "Client Name 3",
    role: "Project Manager",
    review:
      "A reliable team with a strong focus on quality and modern technology. The solution was delivered with care and professionalism.",
    rating: 4,
  },
];

const Testimonials = () => {
  return (
    <section className="bg-yellow-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-yellow-600 font-semibold uppercase tracking-wider text-sm">
            Client Feedback
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold mt-3">
            What Our Clients <span className="text-yellow-600">Say</span>
          </h2>

          <p className="text-gray-600 mt-5 leading-7">
            Building strong relationships through quality work, clear
            communication, and customer-focused solutions.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white p-8 rounded-2xl border border-yellow-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <MessageSquareQuote size={35} className="text-yellow-500 mb-5" />

              {/* Star Rating */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    size={18}
                    className={
                      index < item.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>

              {/* Review */}
              <p className="text-gray-600 leading-7 mb-7">"{item.review}"</p>

              {/* Client Details */}
              <div className="border-t border-yellow-100 pt-5">
                <h3 className="font-bold text-lg">{item.name}</h3>
                <p className="text-gray-500 text-sm">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
