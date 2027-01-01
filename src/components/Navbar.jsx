import { useState } from "react";
import { GraduationCap, Menu, Search, X, ChevronRight } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about-us" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();

    if (searchTerm.trim()) {
      navigate(`/services?search=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm("");
      setIsOpen(false);
    }
  };

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b-6 border-yellow-500 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2 group"
          >
            <div className="bg-indigo-100 p-2 rounded-xl group-hover:bg-yellow-100 transition-colors">
              <GraduationCap
                size={38}
                strokeWidth={2}
                className="text-indigo-800"
              />
            </div>

            <div className="hidden sm:block">
              <h1 className="text-xl font-extrabold text-indigo-900 leading-tight">
                Modern IT
              </h1>
              <p className="text-xs font-medium tracking-widest text-gray-500">
                DIGITAL SOLUTIONS
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300
                    ${
                      location.pathname === link.path
                        ? "text-indigo-800 bg-indigo-50"
                        : "text-gray-600 hover:text-indigo-800 hover:bg-indigo-50"
                    }`}
                >
                  {link.name}

                  {location.pathname === link.path && (
                    <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-yellow-500 rounded-full" />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="hidden lg:flex items-center bg-gray-50 border border-gray-200 rounded-full px-4 py-2 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100 transition-all"
          >
            <Search size={17} className="text-gray-400" />

            <input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent outline-none px-2 w-32 xl:w-40 text-sm text-gray-700"
            />
          </form>

          {/* Authentication Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              className="px-5 py-2 text-sm font-semibold text-indigo-800 rounded-full hover:bg-indigo-50 transition-all"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-800 text-white text-sm font-semibold rounded-full hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 hover:-translate-y-0.5 transition-all duration-300"
            >
              Get Started
              <ChevronRight size={16} />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
            className="md:hidden p-2 rounded-lg text-indigo-900 hover:bg-indigo-50 transition-all"
          >
            {isOpen ? <X size={27} /> : <Menu size={27} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-100 py-5 animate-in fade-in slide-in-from-top-2">
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    onClick={closeMenu}
                    className={`block px-4 py-3 rounded-xl font-semibold transition-all ${
                      location.pathname === link.path
                        ? "bg-indigo-50 text-indigo-800"
                        : "text-gray-600 hover:bg-indigo-50 hover:text-indigo-800"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile Search */}
            <form
              onSubmit={handleSearch}
              className="flex items-center mt-4 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3"
            >
              <Search size={18} className="text-gray-400" />

              <input
                type="text"
                placeholder="Search services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-transparent outline-none px-3 w-full text-sm"
              />

              <button type="submit" aria-label="Search">
                <ChevronRight size={18} className="text-indigo-800" />
              </button>
            </form>

            {/* Mobile Authentication */}
            <div className="flex gap-3 mt-5">
              <Link
                to="/login"
                onClick={closeMenu}
                className="flex-1 text-center border border-indigo-800 text-indigo-800 py-3 rounded-xl font-semibold"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={closeMenu}
                className="flex-1 text-center bg-indigo-800 text-white py-3 rounded-xl font-semibold"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
