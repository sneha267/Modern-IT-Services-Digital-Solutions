import { useState } from "react";
import { 
  //GraduationCap, 
  Menu, Search, X, ChevronRight } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading } = useAuth();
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
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsOpen(false);
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };
  return (
    <>
      {/* MAIN NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b-6 border-yellow-500 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link
              to="/"
              onClick={closeMenu}
              className="flex items-center gap-2 group"
            >
              <div className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-100 border border-blue-100 shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-300">
                <span className="text-4xl sm:text-5xl font-black italic leading-none bg-gradient-to-br from-indigo-900 via-blue-600 to-cyan-400 bg-clip-text text-transparent">
                  M
                </span>

                <span className="absolute top-1 right-1 w-2 h-2 bg-cyan-400 rounded-sm" />
                <span className="absolute top-4 -right-1 w-1.5 h-1.5 bg-indigo-500 rounded-sm" />
                <span className="absolute top-0 right-4 w-1.5 h-1.5 bg-blue-500 rounded-sm" />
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
                    className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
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

            {/* Desktop Search */}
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

            {/* Desktop Authentication */}
            <div className="hidden md:flex items-center gap-3">
              {!loading &&
                (user ? (
                  <>
                    <span className="text-sm font-semibold text-indigo-800">
                      Welcome, {user.displayName || user.email}
                    </span>

                    <button
                      onClick={handleLogout}
                      className="px-5 py-2 bg-indigo-800 text-white text-sm font-semibold rounded-full hover:bg-indigo-700 transition-all"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <div>
                    {/* <Link
                      to="/login"
                      className="px-5 py-2 text-sm font-semibold text-indigo-800 rounded-full hover:bg-indigo-50 transition-all"
                    >
                      Login
                    </Link> */}

                    <Link
                      to="/register"
                      className="flex items-center gap-2 px-5 py-2.5 bg-indigo-800 text-white text-sm font-semibold rounded-full hover:bg-indigo-700 transition-all duration-300"
                    >
                      Get Started
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                ))}
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation"
              aria-expanded={isOpen}
              className="md:hidden ml-auto p-2 rounded-lg text-indigo-900 hover:bg-indigo-50 transition-all"
            >
              {isOpen ? <X size={27} /> : <Menu size={27} />}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE OVERLAY - OUTSIDE NAVBAR */}
      <div
        onClick={closeMenu}
        className={`fixed inset-0 top-20 bg-black/50 z-[60] md:hidden transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      />

      {/* MOBILE SIDEBAR - OUTSIDE NAVBAR */}
      <div
        className={`fixed top-20 right-0 bottom-0 w-[80%] max-w-sm bg-indigo-950 shadow-2xl z-[70] md:hidden transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-5">
          {/* Sidebar Heading */}
          <div className="mb-6 pb-4 border-b border-indigo-800">
            <h2 className="text-lg font-bold text-white">Modern IT</h2>

            <p className="text-xs tracking-widest text-yellow-500">
              DIGITAL SOLUTIONS
            </p>
          </div>

          {/* Navigation Links */}
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  onClick={closeMenu}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl font-semibold transition-all duration-200 ${
                    location.pathname === link.path
                      ? "bg-yellow-500 text-indigo-950 shadow-md"
                      : "text-white hover:bg-indigo-800 hover:text-yellow-400"
                  }`}
                >
                  {link.name}
                  <ChevronRight size={18} />
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Search */}
          <form
            onSubmit={handleSearch}
            className="flex items-center mt-6 bg-indigo-800 border border-indigo-700 rounded-xl px-4 py-3 focus-within:border-yellow-400 transition-all"
          >
            <Search size={18} className="text-indigo-300" />

            <input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent outline-none px-3 w-full text-sm text-white placeholder:text-indigo-300"
            />

            <button type="submit" aria-label="Search">
              <ChevronRight size={20} className="text-yellow-400" />
            </button>
          </form>

          {/* Mobile Authentication */}
          <div className="flex flex-col gap-3 mt-6">
            {!loading &&
              (user ? (
                <>
                  <p className="text-center text-yellow-400 font-semibold text-sm">
                    Welcome, {user.displayName || user.email}
                  </p>

                  <button
                    onClick={handleLogout}
                    className="text-center border border-yellow-400 text-yellow-400 py-3 rounded-xl font-semibold hover:bg-yellow-400 hover:text-indigo-950 transition-all"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  {/* <Link
                    to="/login"
                    onClick={closeMenu}
                    className="text-center border border-yellow-400 text-yellow-400 py-3 rounded-xl font-semibold hover:bg-yellow-400 hover:text-indigo-950 transition-all"
                  >
                    Login
                  </Link> */}

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="flex items-center justify-center gap-2 bg-yellow-500 text-indigo-950 py-3 rounded-xl font-bold hover:bg-yellow-400 transition-all"
                  >
                    Get Started
                    <ChevronRight size={18} />
                  </Link>
                </>
              ))}
          </div>

          {/* Sidebar Footer */}
          <div className="mt-auto pt-6 border-t border-indigo-800 text-center">
            <p className="text-xs text-indigo-300">
              Modern IT Digital Solutions
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
