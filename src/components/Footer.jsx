
import { GraduationCap, Menu } from "lucide-react";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    // < className=" w-full sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-6 lg:px-8 mx-auto bg-yellow-500 mt-2 pb-10">
    <div className="  w-full mx-auto bg-yellow-500 mt-4 p-10 pb-6 sm:pb-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4 w-full max-w-7xl mx-auto">
        <div className="col-span-1 sm:col-span-2 lg:col-span-2 px-6 sm:px-8 lg:px-10 leading-8">
          <div className="items-center py-4 text-3xl sm:text-4xl text-black font-extrabold">
            <Link className="lg:px-2 text-lg" to="/">
              <GraduationCap
                size={88}
                color="#e81a1a"
                strokeWidth={1.5}
                nonScalingStroke
              />
            </Link>
          </div>
          <p className="text-md  text-black">
            Make work feel a little more human.
            <br /> A calmer, clearer way for teams to move forward.
          </p>
          <div className="flex gap-4 mt-2">
            <a
              href="https://www.linkedin.com/"
              className="w-7 h-7 place-items-center grid font-size-9  text-lg  rounded-full border-2 border-[#526056] text-white bg-black"
            >
              i
            </a>
            <a
              href="https://www.instagram.com/"
              className="w-7 h-7 place-items-center grid font-size-9 text-lg   rounded-full border-2 border-[#526056] text-white bg-black"
            >
              ig
            </a>
            <a
              href="https://x.com/"
              className="w-7 h-7 place-items-center grid font-size-9  text-lg  rounded-full border-2 border-[#526056] text-white bg-black"
            >
              X
            </a>
          </div>
        </div>
        <div className="flex flex-col col-span-1 pt-4 mt-2 sm:mt-4 px-6 sm:px-8 lg:px-10 leading-8">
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
            hello@ModernITServicesDigitalSolutions.example
          </a>
          <span className="text-lg">Made for the team, everywhere</span>
        </div>
      </div>
      <hr className="text-blue-100 mt-10 w-full" />
      <div className="text-center text-black mt-5">
        © 2026 Modern-IT-Services-Digital-Solutions, Inc. All rights reserved.
      </div>
      {/* <div className="text-end text-black">
        privacy
      </div> */}
    </div>
  );
}

export default Footer
