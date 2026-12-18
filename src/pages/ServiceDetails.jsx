import { useParams, useNavigate, Link } from "react-router-dom";
import {servicedatas} from "../data/servicedata.js"
import { MoveLeft, CheckCheck } from "lucide-react";

const ServiceDetails = () => {
  const navigate = useNavigate()
  const {id} =useParams()
  const service = servicedatas.find(
    (item)=>item.id===Number(id))
    if(!service){
      return <h1>Services not Found </h1>
    }
  return (
    <div className="min-h-screen bg-yellow-50 py-6 sm:py-8 lg:py-10 pt-10 pb-4 transition-all delay-150 duration-300 ease-in-out text-black w-full px-3 sm:px-6 lg:px-8  mx-auto">
      <button
        className="rounded hover:text-black px-5 py-1 font-bold border-2 border-yellow-500 hover:bg-yellow-500  transition-transform cursor-pointer duration-300 ease-in-out hover:scale-104"
        onClick={() => navigate("/services")}
      >
        <MoveLeft
          size={40}
          className="text-yellow-500 hover:text-black"
          strokeWidth={1.5}
          nonScalingStroke
        />
      </button>
      <div className="max-w-5xl mx-auto">
        <section className="text-center py-16">
          <span className="text-yellow-500 font-semibold uppercase tracking-wider">
            {service.category}
          </span>

          <h1 className="text-4xl md:text-6xl font-bold mt-4 mb-6">
            {service.name}
          </h1>
          <p className="text-gray-500 text-lg max-w-3xl mx-auto leading-8">
            {service.description}
          </p>
        </section>
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Overview</h2>
          <p className="text-gray-700 text-lg leading-8">{service.overview}</p>
        </section>
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.features.map((feature, index) => (
              <div
                className="bg-white border border-yellow-200 p-6 rounded-xl shadow-sm hover:shadow-lg hover:border-yellow-500 transition-all duration-300"
                key={index}
              >
                <h3 className="text-lg text-gray-800 font-semibold">
                  {feature}
                </h3>
              </div>
            ))}
          </div>
        </section>
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.benefits.map((benefit, index) => (
              <div
                className="flex items-start gap-4 bg-white p-5 rounded-xl border border-yellow-200 shadow-sm hover:shadow-md transition-all"
                key={index}
              >
                <span className="text-blue-400 text-xl">
                  <CheckCheck
                    size={20}
                    color="#ca8a04"
                    strokeWidth={2.5}
                    nonScalingStroke
                  />
                </span>
                <p className="text-gray-700">{benefit}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Technologies that we use</h2>

          <div className="flex flex-wrap gap-4">
            {service.technologies.map((tech, index) => (
              <span
                key={index}
                className="px-5 py-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-800 font-bold hover:bg-yellow-500/20 transition"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
        <Link
          to="/contact"
          className="inline-block bg-yellow-600 hover:bg-yellow-700 px-8 py-3 rounded-lg font-semibold transition"
        >
          Get a Quote
        </Link>
      </div>
    </div>
  );
}

export default ServiceDetails;
