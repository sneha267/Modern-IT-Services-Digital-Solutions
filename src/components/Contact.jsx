import { useState } from "react";
import {
  Mail,
  MapPin,
  ArrowLeft,
  ArrowRight,
  Send,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const Contact = () => {
  const navigate = useNavigate();

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });

    setStatus("");
  };

  // Form validation
  const validateForm = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s-]{10,15}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid phone number";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      console.log("Contact Form Data:", formData);

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    }
  };

  // Contact details
  const contactDetails = [
    {
      icon: Mail,
      title: "Email Us",
      detail: "contact@yourcompany.com",
      description: "Send us your queries anytime.",
    },
    {
      title: "Call Us",
      detail: "+91 9999999999",
      description: "Let's discuss your next project.",
    },
    {
      icon: MapPin,
      title: "Our Location",
      detail: "Maharashtra, India",
      description: "Connecting businesses worldwide.",
    },
  ];

  // Social links
  const socialLinks = [
    {
      name: "LinkedIn",
      link: "https://linkedin.com",
    },
    {
      name: "Instagram",
      link: "https://instagram.com",
    },
    {
      name: "GitHub",
      link: "https://github.com",
    },
  ];

  return (
    <section className="bg-[#f3f6ef] min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-yellow-950 text-white">
        <div className="absolute -top-32 -right-20 w-96 h-96 bg-indigo-700/30 rounded-full blur-3xl" />

        <div className="absolute -bottom-40 -left-20 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-indigo-200 hover:text-yellow-400 transition-all mb-12"
          >
            <ArrowLeft size={19} />
            Back to Home
          </button>

          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-800 border border-indigo-700 text-yellow-300 text-sm font-semibold mb-7">
              <Sparkles size={16} />
              LET'S CONNECT
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Let's Build Something
              <span className="block text-yellow-400 mt-2">
                Amazing Together.
              </span>
            </h1>

            <p className="text-indigo-200 text-base md:text-lg leading-8 max-w-2xl mx-auto">
              Have an idea, a project, or a business challenge? We're here to
              help you transform your vision into innovative digital solutions.
            </p>
          </div>
        </div>
      </div>

      {/* Main Contact Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
          {/* Left Side - Contact Information */}
          <div className="lg:col-span-2">
            <div className="mb-10">
              <p className="text-indigo-700 font-bold uppercase tracking-widest text-sm mb-3">
                Contact Information
              </p>

              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight mb-5">
                We'd Love to
                <span className="text-indigo-700"> Hear From You.</span>
              </h2>

              <p className="text-slate-500 leading-7">
                Whether you're looking for a new website, software development,
                or technical support, our team is ready to help you.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group flex items-center gap-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-indigo-200 transition-all duration-300"
                  >
                    <div className="shrink-0 bg-indigo-50 text-indigo-700 p-4 rounded-xl group-hover:bg-indigo-800 group-hover:text-yellow-400 transition-all duration-300">
                      {Icon && <Icon size={25} />}
                      {!Icon && <span className="text-xl font-bold">@</span>}
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-bold text-slate-900 text-lg">
                        {item.title}
                      </h3>

                      <p className="text-indigo-700 text-sm font-semibold break-all">
                        {item.detail}
                      </p>

                      <p className="text-slate-400 text-xs mt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Social Media */}
            <div className="mt-10">
              <h3 className="text-slate-900 font-bold text-lg mb-4">
                Connect With Us
              </h3>

              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="px-5 py-3 rounded-xl bg-indigo-950 text-white hover:bg-yellow-400 hover:text-indigo-950 transition-all duration-300 shadow-sm"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-indigo-100/50 p-6 sm:p-9 md:p-10">
              <div className="mb-8">
                <div className="inline-flex items-center justify-center bg-yellow-100 text-indigo-800 p-3 rounded-xl mb-5">
                  <MessageCircle size={25} />
                </div>

                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-3">
                  Send Us a Message
                </h2>

                <p className="text-slate-500 text-sm leading-6">
                  Fill in the details below. We'd love to know more about your
                  requirements.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name and Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 transition-all"
                    />

                    {errors.name && (
                      <p className="text-red-500 text-xs mt-2">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 transition-all"
                    />

                    {errors.email && (
                      <p className="text-red-500 text-xs mt-2">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 transition-all"
                  />

                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-2">{errors.phone}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Your Message
                  </label>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Tell us about your project, ideas or requirements..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 transition-all resize-none"
                  />

                  {errors.message && (
                    <p className="text-red-500 text-xs mt-2">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Success Message */}
                {status === "success" && (
                  <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-sm">
                    Your form passed validation successfully!
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  className="group w-full flex items-center justify-center gap-3 bg-indigo-800 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 hover:shadow-indigo-300 hover:-translate-y-0.5 transition-all duration-300"
                >
                  Send Message
                  <Send
                    size={18}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </button>

                <p className="text-center text-xs text-slate-400">
                  We'd love to hear about your next big idea.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="relative overflow-hidden bg-indigo-950 rounded-3xl px-8 py-12 md:px-14 text-center">
          <div className="absolute -right-10 -top-20 w-64 h-64 bg-indigo-700/40 rounded-full blur-3xl" />

          <div className="relative">
            <Sparkles className="text-yellow-400 mx-auto mb-5" size={32} />

            <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4">
              Have an Idea? Let's Make It Happen!
            </h2>

            <p className="text-indigo-200 max-w-xl mx-auto leading-7">
              Great digital experiences start with a conversation. Take the
              first step towards your next project.
            </p>

            <button
              onClick={() => navigate("/services")}
              className="inline-flex items-center gap-2 mt-7 bg-yellow-400 text-indigo-950 font-bold px-7 py-3.5 rounded-xl hover:bg-yellow-300 hover:scale-105 transition-all duration-300"
            >
              Explore Our Services
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
