import {
  // GraduationCap,
  // Linkedin,
  // Instagram,
  // Facebook,
  Mail,
  
  MapPin,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
// import { GrFacebookOption } from "react-icons/gr";
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";

import { Link } from "react-router-dom";

const Footer = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about-us" },
    { name: "Our Services", path: "/services" },
    { name: "Contact Us", path: "/contact" },
  ];

  const services = [
    "Web Development",
    "Mobile App Development",
    "UI/UX Design",
    "Cloud Computing",
    "AI & Automation",
    "Cybersecurity",
  ];

  return (
    <footer className="bg-indigo-950 text-white mt-16">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-3 sm:px-8 lg:px-10 pt-8 pb-8 sm:pt-16 sm:pb-12 lg:font-4xl">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-8 lg:gap-8">
          {/* Company Information */}
          <div className="lg:pr-8">
            <Link
              to="/"
              className="flex items-center gap-3 lg:mb-6 sm:mb-4 sm:text-base group w-fit"
            >
              {/* Custom M Logo */}
              <div className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-blue-400 via-cyan-300 to-indigo-400 shadow-md group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
                <span className="text-4xl sm:text-5xl font-black italic leading-none text-indigo-950">
                  M
                </span>

                <span className="absolute top-1 right-1 w-2 h-2 bg-white rounded-sm" />
                <span className="absolute top-4 -right-1 w-1.5 h-1.5 bg-yellow-400 rounded-sm" />
                <span className="absolute top-0 right-4 w-1.5 h-1.5 bg-indigo-950 rounded-sm" />
              </div>

              {/* Brand Name */}
              <div className="flex flex-col leading-none">
                <h2 className="text-md font-extrabold text-white">Modern IT</h2>
                <p className="text-xs tracking-widest text-yellow-400 mt-1">
                  DIGITAL SOLUTIONS
                </p>
              </div>
            </Link>
            <p className="text-indigo-200 text-sm leading-4 text-justify">
              Empowering businesses with innovative technology and modern
              digital solutions. We help turn your ideas into meaningful digital
              experiences.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-3 mt-7 sm:mt-4">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-full bg-indigo-900 hover:bg-yellow-400 hover:text-indigo-950 transition-all duration-300"
              >
                {/* <Linkedin size={19} /> */}

                <FaLinkedin size={20} />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-full bg-indigo-900 hover:bg-yellow-400 hover:text-indigo-950 transition-all duration-300"
              >
                <FaInstagram size={20} />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="p-2.5 rounded-full bg-indigo-900 hover:bg-yellow-400 hover:text-indigo-950 transition-all duration-300"
              >
                <FaFacebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold lg:mb-6 sm:mb-2">Quick Links</h3>

            <div className="w-10 h-1 bg-yellow-400 rounded-full mb-5" />

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-sm text-indigo-200 hover:text-yellow-400 hover:translate-x-1 transition-all duration-300"
                  >
                    <ArrowUpRight size={15} />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold lg:mb-6 sm:mb-2">Our Services</h3>

            <div className="w-10 h-1 bg-yellow-400 rounded-full mb-5" />

            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="flex items-center gap-2 text-sm text-indigo-200 hover:text-yellow-400 hover:translate-x-1 transition-all duration-300"
                  >
                    <ArrowUpRight size={15} />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-bold lg:mb-6 sm:mb-2 ">Get In Touch</h3>

            <div className="w-10 h-1 bg-yellow-400 rounded-full mb-5" />

            <p className="text-sm text-indigo-200 leading-4 mb-6">
              Have a project in mind? Let's discuss how we can help your
              business grow.
            </p>

            <div className="space-y-5">
              <a
                href="mailto:hello@mitsdsolutions.example"
                className="flex items-start gap-3 text-sm text-indigo-200 hover:text-yellow-400 transition-colors"
              >
                <Mail size={19} className="text-yellow-400 shrink-0 mt-1" />
                <span className="break-all">hello@mitsdsolutions.example</span>
              </a>

              <div className="flex items-start gap-3 text-sm text-indigo-200">
                <MapPin size={19} className="text-yellow-400 shrink-0 mt-1" />
                <span>Digital Solutions, India</span>
              </div>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-2 bg-yellow-400 text-indigo-950 px-5 py-3 rounded-lg font-bold text-sm hover:bg-yellow-300 hover:shadow-lg hover:shadow-yellow-400/20 transition-all duration-300"
            >
              Let's Talk
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-indigo-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p className="text-sm text-indigo-300">
              © {new Date().getFullYear()} Modern IT Services Digital Solutions.
              All rights reserved.
            </p>

            <div className="flex gap-6 text-sm text-indigo-300">
              <Link to="/" className="hover:text-yellow-400 transition-colors">
                Privacy Policy
              </Link>

              <Link to="/" className="hover:text-yellow-400 transition-colors">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
        {/* <div className="flex flex-col col-span-1 pt-4 mt-2 sm:mt-4 px-6 sm:px-8 lg:px-10 leading-8">
          <Link to="/#features" className="leading-[2.5] text-lg   text-black">
            Features
          </Link>
          <Link to="/#" className="leading-[2.5]  text-lg    text-black">
            Dashboard
          </Link>
          <Link
            to="/#how-it-works"
            className="leading-[2.5] text-lg   text-black"
          >
            How-it-works
          </Link>
          <Link to="/#pricing" className="leading-[2.5] text-lg  text-black">
            Pricing
          </Link>
        </div>
        <div className="flex flex-col col-span-1 pt-4 mt-2 sm:mt-4 px-6 sm:px-8 lg:px-10 ">
          <Link to="/#contact" className=" text-lg leading-[2.5]   text-black">
            About us
          </Link>
          <Link
            to="/#contact"
            className="   text-lg  leading-[2.5]  text-black"
          >
            Contact
          </Link>
          <Link
            to="/#help-center"
            className=" leading-[2.5] text-lg    text-black"
          >
            Help center
          </Link>
          <Link to="/#faqs" className=" leading-[2.5] text-lg  text-black">
            FAQs
          </Link>
        </div>
        <div className="flex flex-col col-span-1 pt-4 mt-2 sm:mt-4 text-black leading-8 px-6 sm:px-8 lg:px-10">
          <p className="text-lg">GET IN TOUCH</p>
          <a
            href="hello@ModernITServicesDigitalSolutions.example"
            className="leading-[2.5] text-lg text-black"
          >
            hello@MITSDS.com
          </a>
          <span className="text-lg">Made for the team, everywhere</span>
        </div> */}
      </div>
    </footer>
  );
};

export default Footer;
