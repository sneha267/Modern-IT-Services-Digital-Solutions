import { useState } from "react";
import { categories, servicedatas } from "../data/servicedata.js";
import { Link, useSearchParams } from "react-router-dom";
const ServiceCard = ({ serviceRef }) => {
  const [selectedCategory, setSelectedCategory] = useState("All Services");
  // const filterservice =
  //   selectedCategory === "All Services"
  //     ? servicedatas
  //     : servicedatas.filter((item) => item.category === selectedCategory);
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
  return (
    <div className="mt-8" id="service-list" ref={serviceRef}>
       <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border-2 border-yellow-500 rounded-lg p-3 outline-none cursor-pointer">
          {categories.map((category, index) => (
          <option key={index} value={category}>
            {category}
        </option>
        ))} 
   </select>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {filteredServices.length > 0 ? (
          filteredServices.map((items) => (
          <div
            className="border border-gray-200 rounded-xl p-5 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            key={items.id}
          >
            <h2 className="text-xl font-bold mb-3">{items.name}</h2>
            <p className="text-gray-500">{items.description}</p>

            <Link
              to={`/services/${items.id}`}
              className="mt-5 text-yellow-600 font-semibold hover:text-yellow-700"
            >
              Explore More →
            </Link>
          </div>
            ))
) : (
  <p className="text-center text-gray-500 col-span-full py-10">
    No services found. Try another search.
  </p>
)}
        
      
      </div>
    </div>
  );
};

export default ServiceCard

