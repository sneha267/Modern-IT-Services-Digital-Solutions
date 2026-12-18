import { useState } from "react";
import { categories, servicedatas } from "../data/servicedata.js";
import {Link} from "react-router-dom";
const ServiceCard = () => {

    const [selectedCategories, setSelecetedCategories] =
      useState("All Services");
    const filterservice =
      selectedCategories === "All Services"
        ? servicedatas
        : servicedatas.filter((item) => item.category === selectedCategories);
  return (
   <div className="mt-8" id="service-list">
      <select
        value={selectedCategories}
        onChange={(e) => setSelecetedCategories(e.target.value)}
        className="border-2 border-yellow-500 rounded-lg p-3 outline-none cursor-pointer"
      >
        {categories.map((items, index) => (
          <option key={index} value={items}>
            {items}
          </option>
        ))}
      </select>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {filterservice.map((items) => (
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
        ))}
      </div>
    </div>
  );
}

export default ServiceCard

