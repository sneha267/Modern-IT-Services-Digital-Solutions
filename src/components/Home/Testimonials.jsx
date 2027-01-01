import { useState, useEffect } from "react";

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
  const [activeIndex, setActiveIndex] = useState(0);

  // Automatic slider for mobile
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Testimonial Card Component
  const TestimonialCard = ({ item }) => (
    <div className="bg-white h-full p-6 sm:p-8 rounded-xl sm:rounded-2xl border border-yellow-200 shadow-sm hover:shadow-xl transition-all duration-300">
      {/* Quote Icon */}
      <MessageSquareQuote size={30} className="text-yellow-500 mb-3 sm:mb-5" />

      {/* Star Rating */}
      <div className="flex gap-1 mb-3 sm:mb-5">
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
      <p className="text-gray-600 text-sm sm:text-base leading-6 sm:leading-7 mb-4 sm:mb-7">
        "{item.review}"
      </p>

      {/* Client Details */}
      <div className="border-t border-yellow-100 pt-3 sm:pt-5">
        <h3 className="font-bold text-base sm:text-lg">{item.name}</h3>

        <p className="text-gray-500 text-xs sm:text-sm">{item.role}</p>
      </div>
    </div>
  );

  return (
    <section className="bg-yellow-50 py-4 px-3 sm:py-15 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-14">
          <span className="text-yellow-600 font-semibold uppercase tracking-wider text-xs sm:text-sm">
            Client Feedback
          </span>

          <h2 className="text-2xl sm:text-4xl font-bold mt-2 sm:mt-3">
            What Our Clients <span className="text-yellow-600">Say</span>
          </h2>

          <p className="text-gray-600 text-sm sm:text-base mt-2 sm:mt-5 leading-6 sm:leading-7">
            Building strong relationships through quality work, clear
            communication, and customer-focused solutions.
          </p>
        </div>

        {/* Mobile Automatic Slider */}
        <div className="md:hidden">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${activeIndex * 100}%)`,
              }}
            >
              {testimonials.map((item) => (
                <div key={item.id} className="w-full flex-shrink-0 px-1">
                  <TestimonialCard item={item} />
                </div>
              ))}
            </div>
          </div>

          {/* Slider Navigation Dots */}
          <div className="flex items-center justify-center gap-2 mt-4">
            {testimonials.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-7 bg-yellow-500"
                    : "w-2.5 bg-yellow-200"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop & Tablet Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {testimonials.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
