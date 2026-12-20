import {useNavigate} from 'react-router-dom'
import { ArrowRight, Code2, Sparkles } from "lucide-react";
import AboutPreview from "../components/Home/AboutPreview.jsx";
import FeaturedServices from "../components/Home/FeaturedServices.jsx";
import WhyChooseUs from "../components/Home/WhyChooseUs.jsx";
import ProjectsPreview from "../components/Home/ProjectsPreview.jsx";
import Testimonials from "../components/Home/Testimonials.jsx";
import ContactCTA from "../components/Home/ContactCTA.jsx";
const Home = () => {
  const navigate = useNavigate()
  return (
    <main className="min-h-screen bg-yellow-50 text-black">
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-yellow-950 text-white px-6 py-24 lg:py-32">
        <div className="absolute top-10 right-10 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl"></div>
        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-400/40 bg-yellow-400/10 text-yellow-400 text-sm font-semibold mb-6">
              <Sparkles size={16} />
              Modern IT Services & Digital Solutions
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Transforming Ideas Into
              <span className="text-yellow-400"> Digital Reality</span>
            </h1>
            <p className="text-gray-300 text-base sm:text-lg leading-8 mt-6 max-w-xl">
              We build innovative websites, mobile applications, and custom
              software solutions that help businesses grow, innovate, and
              succeed in the digital world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button
                onClick={() => navigate("/services")}
                className="flex items-center justify-center gap-2 bg-yellow-400 text-black px-7 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition duration-300"
              >
                Explore Services
                <ArrowRight size={18} />
              </button>

              <button
                onClick={() => navigate("/contact")}
                className="border border-yellow-400 text-yellow-400 px-7 py-3 rounded-lg font-semibold hover:bg-yellow-400 hover:text-black transition duration-300"
              >
                Contact Us
              </button>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative w-full max-w-md bg-white/5 border border-yellow-400/20 rounded-2xl p-8 shadow-2xl backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-yellow-400 p-3 rounded-xl text-black">
                  <Code2 size={32} />
                </div>

                <div>
                  <h2 className="text-xl font-bold">Digital Innovation</h2>
                  <p className="text-gray-400 text-sm">
                    Technology for tomorrow
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  "Web Development",
                  "Mobile App Development",
                  "UI/UX Design",
                  "AI & Automation",
                ].map((service, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-lg p-4"
                  >
                    <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                    <p className="text-gray-200">{service}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="text-yellow-400 font-semibold">
                  Innovation. Creativity. Technology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <AboutPreview />
      <FeaturedServices />
      <WhyChooseUs />
      <ProjectsPreview />
      <Testimonials/>
      <ContactCTA/>
    </main>
  );
}

export default Home
