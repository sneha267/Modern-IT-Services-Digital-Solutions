import { useNavigate } from "react-router-dom";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";

const ContactCTA = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-yellow-50 px-3 py-4 sm:px-6 sm:py-12">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-yellow-950 rounded-3xl px-4 py-10 sm:px-12 sm:py-16 lg:py-20 text-center">
          {/* Background Decoration */}
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl"></div>

          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl"></div>

          {/* Content */}
          <div className="relative max-w-3xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="bg-yellow-400/10 border border-yellow-400/30 p-4 rounded-2xl">
                <MessageCircle size={35} className="text-yellow-400" />
              </div>
            </div>

            <span className="inline-flex items-center gap-2 text-yellow-400 text-sm font-semibold uppercase tracking-wider">
              <Sparkles size={16} />
              Let's Work Together
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-5 leading-tight">
              Have an Idea?
              <span className="text-yellow-400"> Let's Build It Together!</span>
            </h2>

            <p className="text-gray-300 text-base sm:text-lg leading-8 mt-4 sm:mt-6">
              Whether you need a website, mobile application, or custom software
              solution, we're ready to help turn your ideas into reality. Let's
              discuss your next project.
            </p>

            {/* Button */}
            <button
              onClick={() => navigate("/contact")}
              className="inline-flex items-center justify-center mt-6 sm:mt-9 bg-yellow-400 text-black px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-bold hover:bg-yellow-300 hover:scale-105 transition-all duration-300"
            >
              Get in Touch
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
