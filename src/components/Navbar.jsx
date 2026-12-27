import {useState} from "react"
import { GraduationCap, Menu, Search } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
const Navbar = () => {
  const [isOpen, setIsOpen]=useState(false);
  const toggleMenu=()=>{
    setIsOpen(!isOpen);
  }
  const [searchTerm, setSearchTerm] = useState("")
  const navigate=useNavigate();
  const handleSearch = (e)=>{
    e.preventDefault();
    if(searchTerm.trim()){
      navigate(`/services?search=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm("");
    }
  }
  return (
    <>
      <nav className="sticky top-0 z-50 bg-blue-100 backdrop-blur-md  border-b-6 border-yellow-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4 lg:py-4">
          <div
            to="/"
            className="cursor-pointer flex justify-between items-center text-black"
          >
            <div className=" min-w-0">
              <div className="flex text-2xl  sm:text-3xl md:text-4xl font-extrabold">
                <span className="flex text-indigo-800 text-center place-items-start items-center">
                  <Link className="lg:px-2 text-lg" to="/">
                    <GraduationCap
                      size={88}
                      color="#e81a1a"
                      strokeWidth={1.5}
                      nonScalingStroke
                    />
                  </Link>
                </span>
              </div>
            </div>
            {/* <div className="flex-1 min-w-0"> */}
            <ul className="hidden md:flex flex-wrap justify-center space-x-1 sm:gap-3 md:gap-5 text-4xl items-center max-w-2xl cursor-pointer">
              <li className="text-9xl sm:text-sm px-10 sm:px-3 py-1 sm:py-2   hover:shadow-none outline-indigo-900  hover:bg-yellow-500 hover:scale-105 sm:hover:scale-110 transition-all">
                <Link className="lg:px-2 text-lg" to="/">
                  Home
                </Link>
              </li>
              <li className="text-sm sm:text-sm px-4 sm:px-3 py-1 sm:py-2   hover:shadow-none outline-indigo-900  hover:bg-yellow-500 hover:scale-105 sm:hover:scale-110 transition-all">
                <Link className="lg:px-2 text-lg" to="/about-us">
                  About us
                </Link>
              </li>
              <li className="text-sm sm:text-sm px-2 sm:px-3 py-1 sm:py-2   hover:shadow-none outline-indigo-900  hover:bg-yellow-500 hover:scale-105 sm:hover:scale-110 transition-all">
                <Link className="lg:px-2 text-lg" to="/services">
                  Services
                </Link>
              </li>
              {/* <li className="text-sm sm:text-sm px-2 sm:px-3 py-1 sm:py-2   hover:shadow-none outline-indigo-900  hover:bg-yellow-500 hover:scale-105 sm:hover:scale-110 transition-all">
                <Link className="lg:px-2 text-lg" to="/services-details">
                  Services Details
                </Link>
              </li> */}
            </ul>
            {/* </div> */}
            <form
              onSubmit={handleSearch}
              className="hidden lg:flex items-center border border-indigo-300 rounded-lg bg-white px-3 py-2"
            >
              <input
                type="text"
                placeholder="Search services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="outline-none w-36 xl:w-48 text-sm"
              />
              <button type="submit" aria-label="search services">
                <Search size={20} className="text-indigo-800" />
              </button>
            </form>
            <div className="flex min-w-0">
              <Link
                to="/login"
                className=" shadow-indigo-100 hover:scale-105 sm:hover:scale-110 cursor-pointer rounded bg-green-500 text-white p-1 sm:p-2 sm:mb-2 ml-4 text-sm sm:text-base "
              >
                Login
              </Link>
              <Link
                to="/register"
                className=" shadow-indigo-100 hover:scale-105 sm:hover:scale-110 cursor-pointer rounded bg-blue-500 text-white p-1 sm:p-2 sm:mb-2 ml-4 text-sm sm:text-base "
              >
                Signup
              </Link>
            </div>
            <button
              onClick={toggleMenu}
              aria-label="Toggle navigation"
              aria-expanded={isOpen}
              className="md:hidden text-3xl z-[60] relative focus:outline-none"
            >
              {isOpen ? "X" : <Menu />}
            </button>
          </div>
          {isOpen && (
            <ul
              className="fixed top-0 right-0 h-screen w-64 bg-gray-950 
                   z-50 flex flex-col gap-6 p-6 pt-20 
                   shadow-2xl shadow-black/50 md:hidden text-black text-center"
            >
              <li className="mt-4 text-xl sm:text-sm px-2 sm:px-3 py-1 sm:py-2   hover:shadow-none outline-indigo-900  hover:bg-yellow-500 hover:scale-105 sm:hover:scale-110 transition-all">
                <Link to="/"> Home</Link>
              </li>
              <li className="mt-4 text-xl sm:text-sm px-2 sm:px-3 py-1 sm:py-2   hover:shadow-none outline-indigo-900  hover:bg-yellow-500 hover:scale-105 sm:hover:scale-110 transition-all">
                <Link to="/features">Features</Link>
              </li>
              <li className="mt-4 text-xl sm:text-sm px-2 sm:px-3 py-1 sm:py-2   hover:shadow-none sm:outline-indigo-900  sm:hover:bg-yellow-500 sm:hover:scale-105 sm:hover:scale-110 transition-all">
                <Link to="/pricing">Pricing</Link>
              </li>
              <li className="mt-4 text-xl sm:text-sm px-2 sm:px-3 py-1 sm:py-2   hover:shadow-none xs:outline-indigo-900 sm:hover:bg-yellow-500 sm:outline-indigo-900  hover:bg-yellow-500 transition-all xs:hover:scale-110 transition-all">
                <Link to="/how-it-works">How it works</Link>
              </li>
            </ul>
          )}
        </div>
      </nav>
    </>
  );
}

export default Navbar;
