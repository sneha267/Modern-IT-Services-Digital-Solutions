import { useState } from "react";
import { categories, servicedatas } from "../data/servicedata.js";
import { Link, useSearchParams } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ServiceCard = ({ serviceRef }) => {
  const [selectedCategory, setSelectedCategory] = useState("All Services");
  const [currentIndex, setCurrentIndex] = useState(0);

  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get("search") || "";

  const filteredServices = servicedatas.filter((item) => {
    const matchesCategory =
      selectedCategory === "All Services" ||
      item.category === selectedCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    setCurrentIndex(0);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev >= filteredServices.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev <= 0 ? filteredServices.length - 1 : prev - 1
    );
  };

  return (
    <div className="mt-5 md:mt-8" id="service-list" ref={serviceRef}>

      {/* Category Filter */}
      <div className="flex justify-between items-center gap-3">

        <h2 className="text-lg md:text-2xl font-bold">
          Our Services
        </h2>

        <select
          value={selectedCategory}
          onChange={handleCategoryChange}
          className="border border-yellow-500 rounded-lg px-2 py-2 text-sm md:text-base outline-none cursor-pointer bg-white max-w-[170px] md:max-w-none"
        >
          {categories.map((category, index) => (
            <option key={index} value={category}>
              {category}
            </option>
          ))}
        </select>

      </div>

      {/* Mobile Slider */}
      {filteredServices.length > 0 ? (
        <>
          <div className="md:hidden mt-4">

            <div className="overflow-hidden">

              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${currentIndex * 100}%)`,
                }}
              >

                {filteredServices.map((item) => (
                  <div
                    key={item.id}
                    className="w-full shrink-0 px-1"
                  >
                    <div className="bg-white border border-yellow-200 rounded-xl p-4 shadow-sm min-h-[165px] flex flex-col">

                      <h3 className="text-lg font-bold mb-2">
                        {item.name}
                      </h3>

                      <p className="text-gray-500 text-sm leading-6 line-clamp-3">
                        {item.description}
                      </p>

                      <Link
                        to={`/services/${item.id}`}
                        className="mt-auto pt-3 text-yellow-600 text-sm font-semibold"
                      >
                        Explore More →
                      </Link>

                    </div>
                  </div>
                ))}

              </div>

            </div>

            {/* Slider Controls */}
            <div className="flex items-center justify-between mt-4">

              <span className="text-sm text-gray-500">
                {currentIndex + 1} / {filteredServices.length}
              </span>

              <div className="flex gap-2">

                <button
                  onClick={prevSlide}
                  disabled={filteredServices.length <= 1}
                  className="p-2 rounded-full border border-yellow-500 text-yellow-600 hover:bg-yellow-500 hover:text-black disabled:opacity-40"
                  aria-label="Previous service"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  onClick={nextSlide}
                  disabled={filteredServices.length <= 1}
                  className="p-2 rounded-full border border-yellow-500 text-yellow-600 hover:bg-yellow-500 hover:text-black disabled:opacity-40"
                  aria-label="Next service"
                >
                  <ChevronRight size={20} />
                </button>

              </div>

            </div>

          </div>

          {/* Tablet and Desktop Grid */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">

            {filteredServices.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-200 rounded-xl p-5 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >

                <h3 className="text-xl font-bold mb-3">
                  {item.name}
                </h3>

                <p className="text-gray-500 text-sm lg:text-base leading-7">
                  {item.description}
                </p>

                <Link
                  to={`/services/${item.id}`}
                  className="inline-block mt-5 text-yellow-600 font-semibold hover:text-yellow-700"
                >
                  Explore More →
                </Link>

              </div>
            ))}

          </div>
        </>
      ) : (
        <p className="text-center text-gray-500 py-8">
          No services found. Try another search.
        </p>
      )}

    </div>
  );
};

export default ServiceCard;
