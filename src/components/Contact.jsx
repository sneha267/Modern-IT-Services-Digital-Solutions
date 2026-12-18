import { useState } from "react";
import { Mail, Phone, MapPin, MoveLeft } from "lucide-react";
import {useNavigate} from "react-router-dom"

const Contact = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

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

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      try {
      
        console.log("Contact Form Data:", formData);

        setStatus("success");

        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      } catch (error) {
        setStatus("error",error);
      }
    }
  };

  return (
    <section className="min-h-screen bg-yellow-100/50 text-black px-6 py-20">
      <button
        onClick={() => navigate("/")}
        className="rounded hover:text-black px-5 py-1 text-bold border-3 border-yellow-500 hover:bg-yellow-500  transition-transform cursor-pointer duration-300 ease-in-out hover:scale-104"
      >
        <MoveLeft
          size={40}
          className="text-yellow-500 hover:text-black"
          strokeWidth={1.5}
          nonScalingStroke
        />
      </button>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-yellow-400 font-semibold tracking-widest uppercase mb-3">
            Get In Touch
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Let's Start a <span className="text-yellow-500">Conversation</span>
          </h1>
          <p className="text-black max-w-2xl mx-auto">
            Have a project in mind or need help with your business? We'd love to
            hear from you. Send us a message and let's build something amazing
            together.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Contact Information</h2>

              <p className="text-black">
                Reach out to us through any of the following channels. Our team
                will be happy to assist you.
              </p>
            </div>

            <div className="flex items-center gap-5 p-5 rounded-xl bg-white border border-gray-800">
              <div className="bg-yellow-500/10 p-4 rounded-lg">
                <Mail className="text-yellow-400" size={25} />
              </div>

              <div>
                <h3 className="font-semibold mb-1">Email Us</h3>
                <p className="text-black text-sm">contact@yourcompany.com</p>
              </div>
            </div>

            <div className="flex items-center gap-5 p-5 rounded-xl bg-white border border-gray-800">
              <div className="bg-yellow-500/10 p-4 rounded-lg">
                <Phone className="text-yellow-400" size={25} />
              </div>

              <div>
                <h3 className="font-semibold mb-1">Call Us</h3>
                <p className="text-black text-sm">+91 99999999</p>
              </div>
            </div>

            <div className="flex items-center gap-5 p-5 rounded-xl bg-yellow-500 border border-gray-800">
              <div className="bg-white p-4 rounded-lg">
                <MapPin className="text-yellow-400" size={25} />
              </div>

              <div>
                <h3 className="font-semibold mb-1">Our Location</h3>
                <p className="text-black text-sm">Maharashtra, India</p>
              </div>
            </div>

            <div className="pt-5">
              <h3 className="font-semibold mb-5">Follow Us</h3>

              <div className="flex gap-4">
                {[
                  { name: "Github", link: "https://github.com", icon: "GH" },
                  {
                    name: "Linkedin",
                    link: "https://linkedin.com",
                    icon: "IN",
                  },
                  {
                    name: "Instagram",
                    link: "https://instagram.com",
                    icon: "IG",
                  },
                  { name: "Twitter", link: "https://twitter.com", icon: "X" },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-white border border-gray-800 hover:bg-yellow-600 hover:border-yellow-600 transition duration-300"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-800 rounded-2xl p-6 md:p-10">
            <h2 className="text-2xl font-bold mb-2">Send Us a Message</h2>

            <p className="text-black text-sm mb-8">
              Fill out the form below and we'll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm mb-2">Full Name</label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full bg-white border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-yellow-500 transition"
                />

                {errors.name && (
                  <p className="text-red-400 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm mb-2">Email Address</label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full bg-white border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-yellow-500 transition"
                />

                {errors.email && (
                  <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm mb-2">Phone Number</label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full bg-white border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-yellow-500 transition"
                />

                {errors.phone && (
                  <p className="text-red-400 text-sm mt-1">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-sm mb-2">Your Message</label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Tell us about your project..."
                  className="w-full bg-white border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-yellow-500 transition resize-none"
                />

                {errors.message && (
                  <p className="text-red-400 text-sm mt-1">{errors.message}</p>
                )}
              </div>

              {status === "success" && (
                <div className="bg-green-500/10 border border-green-500/30 text-green-400 p-4 rounded-lg">
                  Your message has been submitted successfully!
                </div>
              )}

              {status === "error" && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-lg">
                  Something went wrong. Please try again.
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-yellow-600 hover:bg-yellow-700 py-3 rounded-lg font-semibold transition duration-300"
              >
                Send Message
                {/* <Send size={18} /> */}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
