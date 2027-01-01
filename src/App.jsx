import './App.css'
import Navbar from "./components/Navbar.jsx";
import Aboutus from "./components/Aboutus.jsx";
import Services from "./pages/Services.jsx";
import Footer from "./components/Footer.jsx";
import ServicesDetails from "./pages/ServiceDetails.jsx";
import Contact from "./components/Contact.jsx";
import Projects from "./components/Projects.jsx";
import Dashboard from "./pages/Home.jsx";
import PageNotFound from "./pages/PageNotFound.jsx";
// import { useEffect } from "react";
// import { useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import {BrowserRouter as Browser, Routes, Route} from "react-router-dom"
import ScrollToTop from "./components/ScrollToTop";
function App() {



  return (
    <div className=" bg-white max-h-full">
      <Browser>
        <Navbar />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/about-us" element={<Aboutus />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServicesDetails />} />
          <Route path="/projects-portfolio" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/*" element={<PageNotFound />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
        <Footer />
      </Browser>
    </div>
  );
}

export default App


