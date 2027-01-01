import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import ServiceCard from "../components/ServiceCard.jsx";

const Services = () => {
  const navigate = useNavigate();
  const serviceRef = useRef(null);
  const [currentStep, setCurrentStep] = useState(0);

  const reasons = [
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
  ];

  const steps = [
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
  ];

  const handleStepScroll = (e) => {
    const slider = e.currentTarget;

    const index = Math.round(
      slider.scrollLeft / slider.clientWidth
    );

    setCurrentStep(Math.min(index, steps.length - 1));
  };

  const goToStep = (index) => {
    document
      .getElementById(`work-step-${index}`)
      ?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "start",
      });
  };

  return (
    <div className="min-h-screen pt-5 md:pt-10 bg-yellow-100/50 mb-4 text-black px-3 sm:px-4 mx-auto">

      <div className="max-w-6xl mx-auto">

        {/* Hero Section */}
        <section className="mt-3 md:mt-6">

          <h1 className="text-2xl md:text-4xl mb-3 text-center font-bold border-l-4 border-yellow-400 px-3">
            Innovative IT Services & Digital Solutions
          </h1>

          <p className="mt-3 md:mt-4 text-sm md:text-base text-gray-600 text-center leading-6 md:leading-7">
            We provide modern technology solutions designed to help businesses
            grow, innovate, and stay ahead in the digital world. From custom
            software development to digital transformation, we turn complex
            challenges into simple, effective solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mt-5 max-w-xl mx-auto">

            <button
              onClick={() =>
                serviceRef.current?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="rounded-lg text-yellow-600 px-4 py-3 text-sm md:text-base border-2 border-yellow-500 hover:bg-yellow-500 hover:text-black transition-all duration-300 cursor-pointer flex-1"
            >
              Explore Our Services
            </button>

            <button
              onClick={() => navigate("/contact")}
              className="rounded-lg text-yellow-600 px-4 py-3 text-sm md:text-base border-2 border-yellow-500 hover:bg-yellow-500 hover:text-black transition-all duration-300 cursor-pointer flex-1"
            >
              Get a Free Consultation
            </button>

          </div>
        </section>

        {/* Services */}
        <div className="mt-6 md:mt-10">
          <ServiceCard serviceRef={serviceRef} />
        </div>

        {/* What We Do */}
        <section className="py-8 md:py-14">

          <div className="text-center mb-6 md:mb-10">

            <h2 className="text-2xl md:text-4xl font-bold">
              What We Do
            </h2>

            <p className="text-gray-600 text-sm md:text-base mt-2 md:mt-4 max-w-2xl mx-auto leading-6">
              We combine technology, creativity, and expertise to deliver
              digital solutions that make a difference.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">

            {[
              {
                title: "Custom Development",
                description:
                  "We build customized websites, applications, and software solutions that match your business requirements.",
              },
              {
                title: "Digital Transformation",
                description:
                  "We help businesses adopt modern technologies, automate processes, and improve operational efficiency.",
              },
              {
                title: "Technology Consulting",
                description:
                  "We provide technology guidance and practical solutions to help businesses make better decisions.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-4 md:p-7 rounded-xl border border-yellow-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >

                <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-sm md:text-base leading-6 md:leading-7">
                  {item.description}
                </p>

              </div>
            ))}

          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-8 md:py-14">

          <div className="text-center mb-6 md:mb-10">

            <h2 className="text-2xl md:text-4xl font-bold">
              Why Choose Us?
            </h2>

            <p className="text-gray-600 text-sm md:text-base mt-2 md:mt-4">
              We focus on delivering technology solutions that create real value.
            </p>

          </div>

          {/* 2 Columns on Mobile, 4 Columns on Desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">

            {reasons.map((item, index) => (
              <div
                key={index}
                className="bg-yellow-50 border border-yellow-300 rounded-xl p-3 sm:p-4 md:p-6 hover:bg-yellow-100 hover:shadow-lg transition-all duration-300"
              >

                <span className="text-yellow-600 text-2xl md:text-3xl font-bold">
                  0{index + 1}
                </span>

                <h3 className="text-sm sm:text-base md:text-lg font-bold mt-2 md:mt-4 mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-xs sm:text-sm leading-5 md:leading-6">
                  {item.description}
                </p>

              </div>
            ))}

          </div>
        </section>

        {/* How We Work */}
        <section className="py-8 md:py-14">

          <div className="text-center mb-6 md:mb-10">

            <h2 className="text-2xl md:text-4xl font-bold">
              How We Work
            </h2>

            <p className="text-gray-600 text-sm md:text-base mt-2 md:mt-4">
              A simple and structured approach to turning ideas into solutions.
            </p>

          </div>

          {/* Mobile Horizontal Swipe Slider */}
          <div className="md:hidden">

            <div
              id="work-slider"
              onScroll={handleStepScroll}
              className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-3 scrollbar-hide"
            >

              {steps.map((step, index) => (
                <div
                  key={step.number}
                  id={`work-step-${index}`}
                  className="min-w-full snap-center"
                >

                  <div className="bg-white p-5 rounded-xl border border-yellow-200 shadow-sm min-h-[175px]">

                    <span className="text-3xl font-extrabold text-yellow-500">
                      {step.number}
                    </span>

                    <h3 className="font-bold text-lg mt-3 mb-2">
                      {step.title}
                    </h3>

                    <p className="text-gray-600 text-sm leading-6">
                      {step.description}
                    </p>

                  </div>

                </div>
              ))}

            </div>

            {/* Slider Indicators */}
            <div className="flex justify-center gap-2 mt-3">

              {steps.map((step, index) => (
                <button
                  key={step.number}
                  onClick={() => goToStep(index)}
                  aria-label={`Go to step ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentStep === index
                      ? "w-6 bg-yellow-500"
                      : "w-2 bg-gray-300"
                  }`}
                />

              ))}

            </div>

          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {steps.map((step) => (
              <div
                key={step.number}
                className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300"
              >

                <span className="text-4xl font-extrabold text-yellow-500">
                  {step.number}
                </span>

                <h3 className="font-bold text-lg mt-4 mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-600 leading-7">
                  {step.description}
                </p>

              </div>
            ))}

          </div>

        </section>

        {/* Call To Action */}
        <section className="bg-gray-950 text-white rounded-xl md:rounded-2xl p-6 md:p-14 text-center my-8 md:my-12">

          <h2 className="text-2xl md:text-4xl font-bold">
            Have a Project in Mind?
          </h2>

          <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto mt-3 md:mt-5 leading-6 md:leading-7">
            Let's work together to turn your ideas into powerful digital
            solutions. Get in touch with our team today.
          </p>

          <button
            onClick={() => navigate("/contact")}
            className="mt-5 md:mt-8 bg-yellow-500 text-black px-6 md:px-8 py-3 rounded-lg text-sm md:text-base font-bold hover:bg-yellow-400 hover:scale-105 transition-all duration-300"
          >
            Let's Talk About Your Project →
          </button>

        </section>

      </div>
    </div>
  );
};

export default Services;