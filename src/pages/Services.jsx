import {useRef} from "react"
// import { ToggleRight, ToggleLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ServiceCard from "../components/ServiceCard.jsx";
const Services = () => {
  const navigate = useNavigate();
  const serviceRef = useRef(null)
  return (
    <div className="h-full pt-10 bg-yellow-100/50 mb-4  text-black max-w-full px-4  mx-auto">
      <div className="max-w-6xl mt-4 mx-auto">
        <h1 className="lg:text-4xl text-2xl mb-2 text-center border-l-4 border-yellow-400 px-4 mt-6 font-bold ">
          Innovative IT Services & Digital Solutions
        </h1>
        <p className=" mb-2 mt-4 lg:text-center text-gray-500 text-justify ">
          We provide modern technology solutions designed to help businesses
          grow, innovate, and stay ahead in the digital world. From custom
          software development to digital transformation, we turn complex
          challenges into simple, effective solutions.
        </p>
        <div className="grid grid-cols-2 gap-5 mt-4">
          <button
            onClick={() =>
              serviceRef.current?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="rounded text-yellow-500 p-4 border-2 border-yellow-500 hover:bg-yellow-500 hover:text-black transition-transform cursor-pointer duration-300 ease-in-out hover:scale-105"
          >
            Explore Our Services
          </button>
          <button
            onClick={() => navigate("/contact")}
            className="rounded text-yellow-500 p-4 border-2 border-yellow-500 hover:bg-yellow-500 hover:text-black transition-transform cursor-pointer duration-300 ease-in-out hover:scale-104"
          >
            Get a Free Consultation
          </button>
        </div>
        <ServiceCard serviceRef={serviceRef} />
        <section className="py-14">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold">What We Do</h2>

            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              We combine technology, creativity, and expertise to deliver
              digital solutions that make a difference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-7 rounded-xl border border-yellow-200 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
              <h3 className="text-xl font-bold mb-3">Custom Development</h3>

              <p className="text-gray-600 leading-7">
                We build customized websites, applications, and software
                solutions that match your business requirements.
              </p>
            </div>

            <div className="bg-white p-7 rounded-xl border border-yellow-200 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
              <h3 className="text-xl font-bold mb-3">Digital Transformation</h3>

              <p className="text-gray-600 leading-7">
                We help businesses adopt modern technologies, automate
                processes, and improve operational efficiency.
              </p>
            </div>

            <div className="bg-white p-7 rounded-xl border border-yellow-200 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
              <h3 className="text-xl font-bold mb-3">Technology Consulting</h3>

              <p className="text-gray-600 leading-7">
                We provide technology guidance and practical solutions to help
                businesses make better decisions.
              </p>
            </div>
          </div>
        </section>
        <section className="py-14">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold">Why Choose Us?</h2>

            <p className="text-gray-600 mt-4">
              We focus on delivering technology solutions that create real
              value.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: "Quality Solutions",
                description:
                  "We focus on building reliable and high-quality digital products.",
              },
              {
                title: "Modern Technology",
                description:
                  "We use modern tools and technologies to develop effective solutions.",
              },
              {
                title: "Customer Focus",
                description:
                  "We prioritize business requirements and customer satisfaction.",
              },
              {
                title: "Scalable Solutions",
                description:
                  "We build solutions that can grow with your business.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-yellow-50 border border-yellow-300 rounded-xl p-6 hover:bg-yellow-100 hover:shadow-lg transition-all duration-300"
              >
                <span className="text-yellow-600 text-3xl font-bold">
                  0{index + 1}
                </span>

                <h3 className="text-lg font-bold mt-4 mb-3">{item.title}</h3>

                <p className="text-gray-600 leading-7">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="py-14">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold">How We Work</h2>

            <p className="text-gray-600 mt-4">
              A simple and structured approach to turning ideas into solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                number: "01",
                title: "Understanding Requirements",
                description:
                  "We understand your business goals and project requirements.",
              },
              {
                number: "02",
                title: "Planning & Design",
                description:
                  "We prepare the project structure, design, and development strategy.",
              },
              {
                number: "03",
                title: "Development",
                description:
                  "We develop and test the solution using suitable technologies.",
              },
              {
                number: "04",
                title: "Launch & Support",
                description:
                  "We deploy the solution and provide ongoing technical support.",
              },
            ].map((step, index) => (
              <div
                key={index}
                className="relative bg-white p-6 rounded-xl border border-gray-200 shadow-sm"
              >
                <span className="text-4xl font-extrabold text-yellow-500">
                  {step.number}
                </span>

                <h3 className="font-bold text-lg mt-4 mb-3">{step.title}</h3>

                <p className="text-gray-600 leading-7">{step.description}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="bg-gray-950 text-white rounded-2xl p-8 md:p-14 text-center my-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            Have a Project in Mind?
          </h2>

          <p className="text-gray-300 max-w-2xl mx-auto mt-5 leading-7">
            Let's work together to turn your ideas into powerful digital
            solutions. Get in touch with our team today.
          </p>

          <button
            onClick={() => navigate("/contact")}
            className="mt-8 bg-yellow-500 text-black px-8 py-3 rounded-lg font-bold hover:bg-yellow-400 hover:scale-105 transition-all duration-300"
          >
            Let's Talk About Your Project →
          </button>
        </section>
      </div>
    </div>
  );
};

export default Services;
