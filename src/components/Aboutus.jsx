//import {useState} from 'react'

const Aboutus = () => {
   
  return (
    <div className="pt-10 bg-yellow-100/50 h-full  transition-all delay-150 duration-300 ease-in-out text-black max-w-full px-4  mx-auto lg:text-lg/8 md:text-lg/6">
      {/* <h1 className="text-4xl mb-2  border-l-4 border-yellow-400 px-4 mt-2  ">
        FAQs
      </h1> */}
      <div className="max-w-6xl mt-4 mx-auto">
        <div className="mt-4  ">
          <h1 className="lg:text-4xl md:text-2xl mb-2 font-bold border-l-4 border-yellow-400 px-4 mt-2  ">
            Company Overview
          </h1>
          <img src="https://blog.leena.ai/wp-content/uploads/2021/12/Employee-onboarding-09.png" />
          <p className="text-justify mt-4">
            Company Overview We are a modern IT services and digital solutions
            company dedicated to helping businesses transform their ideas into
            innovative digital experiences. Our goal is to simplify technology,
            solve real-world business challenges, and create solutions that
            drive growth. We specialize in delivering modern web development,
            custom software solutions, UI/UX design, and digital transformation
            services tailored to meet the unique needs of every business. With a
            focus on innovation, quality, and customer satisfaction, we combine
            creativity with the latest technologies to build reliable, scalable,
            and user-friendly digital solutions. Whether you are a startup
            looking to establish your digital presence or an established
            business aiming to modernize your operations, we are committed to
            turning your vision into reality. **We believe technology is more
            than just code — it's a powerful tool for creating opportunities,
            improving experiences, and building the future.
          </p>
          <h1 className="lg:text-4xl md:text-3xl mb-2  border-l-4 border-yellow-400 px-4 mt-10  ">
            Mission and Vision
          </h1>
          <p className="text-justify ">
            To deliver innovative and reliable digital solutions that help
            businesses simplify operations, improve productivity, and achieve
            their goals. We aim to combine creativity, technology, and expertise
            to create meaningful digital experiences. Our Vision To become a
            trusted technology partner for businesses worldwide by embracing
            innovation, adopting emerging technologies, and building digital
            solutions that shape a smarter and more connected future.
          </p>
          <p className="text-lg font-semibold mt-4">Our Core Values</p>
          <ul>
            <li>
              <span className="font-bold"> - Innovation </span> – Always
              exploring better ways to solve problems.
            </li>
            <li>
              <span className="font-bold">- Quality</span> – Delivering reliable
              and high-performing solutions.
            </li>
            <li>
              <span className="font-bold"> - Integrity</span> – Building
              relationships through transparency and trust.
            </li>
            <li>
              <span className="font-bold">- Collaboration</span> – Working
              together to achieve shared goals.
            </li>
            <li>
              <span className="font-bold">- Growth</span> – Continuously
              learning and improving.
            </li>
          </ul>
          <h1 className="text-4xl md:text-2xl mb-2  border-l-4 border-yellow-400 px-4 mt-10  ">
            Company Achievements
          </h1>
          <h3 className="">Our Achievements Speak for Themselves</h3>
          <p>
            Every milestone represents our commitment to innovation, quality,
            and delivering value to our clients.
          </p>
          <div className="grid grid-cols-2 gap-8 md:text-lg/8">
            <div className=" border rounded p-4 ">
              <h2 className="text-4xl font-extrabold">50+</h2>
              <h4 className="font-bold"> Projects Completed</h4>
              <p> Delivering digital solutions across different industries.</p>
            </div>
            <div className=" border rounded p-4">
              <h2 className="text-4xl font-extrabold">30+</h2>
              <h4 className="font-bold"> Happy Clients</h4>
              <p>Building long-term relationships through quality service.</p>
            </div>
            <div className=" border rounded p-4 ">
              <h2 className="text-4xl font-extrabold">10+</h2>
              <h4 className="font-bold"> Technology Experts</h4>
              <p> A team passionate about technology and innovation.</p>
            </div>
            <div className=" border rounded p-4">
              <h2 className="text-4xl font-extrabold">5+</h2>
              <h4 className="font-bold"> Years of experience</h4>
              <p>Continuously evolving with modern technologies.</p>
            </div>
          </div>
          <h1 className="text-4xl md:text-2xl mb-2  border-l-4 border-yellow-400 px-4 mt-10  ">
            Team members section
          </h1>
          <div className="flex flex-col md:flex-row items-stretch text-center gap-4 ">
            <div className="flex flex-col p-4 flex-1 transition-transform duration-300 ease-in-out hover:scale-102 cursor-pointer">
              <img
                className=""
                src="data:image/jpeg;base64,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"
              />
              <div className="bg-gray-500 p-4">
                <h3 className="font-bold bg-gray-500 text-xl">
                  Sophia Williams
                </h3>
                <p>UI/UX Designer</p>
                <p className="leading-4 text-base font-normal">
                  Leads the company's vision, strategy, and business growth.
                </p>
              </div>
            </div>
            <div className="flex flex-col p-4 flex-1 transition-transform duration-300 ease-in-out hover:scale-102 cursor-pointer">
              <img src="data:image/jpeg;base64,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" />
              <div className="bg-gray-500 p-4">
                <h3 className="font-bold">Daniel Smith</h3>
                <p>Full Stack Developer</p>
                <p className="leading-4 text-base">
                  Leads the company's vision, strategy, and business growth.
                </p>
              </div>
            </div>
            <div className="flex flex-col p-4 flex-1 transition-transform duration-300 ease-in-out hover:scale-102 cursor-pointer">
              <img src="data:image/jpeg;base64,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" />
              <div className="bg-gray-500 p-4">
                <h3 className="font-bold">Emma Johnson</h3>
                <p>Project Manager</p>
                <p className="leading-4 text-base">
                  Leads the company's vision, strategy, and business growth.
                </p>
              </div>
            </div>
            <div className="flex flex-col p-4 flex-1 transition-transform duration-300 ease-in-out hover:scale-102 cursor-pointer">
              <img src="data:image/jpeg;base64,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" />
              <div className="bg-gray-500 p-4">
                <h3 className="font-bold">Alex Morgan</h3>
                <p>CEO & Founder</p>
                <p className="leading-4 text-base">
                  Leads the company's vision, strategy, and business growth.
                </p>
              </div>
            </div>
            <div className="flex flex-col p-4 flex-1 transition-transform duration-300 ease-in-out hover:scale-102 cursor-pointer">
              <img src="data:image/jpeg;base64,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" />
              <div className="bg-gray-500 p-4">
                <h3 className="font-bold">Emma Johnson</h3>
                <p>Project Manager</p>
                <p className="leading-4 text-base">
                  Leads the company's vision, strategy, and business growth.
                </p>
              </div>
            </div>
          </div>
          <p className="text-justify"></p>
          <h1 className="text-4xl md:text-2xl mb-2  border-l-4 border-yellow-400 px-4 mt-10  ">
            Our working process
          </h1>
          <div className="flex mt-4 ">
            <div className="flex-1 bg-[#f3f6ef] p-4 rounded">
              <div className="flex   px-2 sm:px-4 py-4 sm:py-6">
                <div className="flex text-center items-center text-2xl sm:text-3xl lg:text-4xl  ">
                  <span className="ml-1 sm:ml-2 text-xl sm:text-2xl lg:text-3xl  icons lavender">
                    ▦
                  </span>
                </div>
                <div className="flex-1 ml-2 min-w-0">
                  <h1 className="text-base font-bold sm:text-lg lg:text-xl">
                    01. Discovery & Planning
                  </h1>

                  <p className="text-xs sm:text-sm lg:text-base">
                    We understand your business goals, requirements, target
                    audience, and project expectations.
                  </p>
                </div>
              </div>
              <div className="flex-1">
                <div className="flex  px-2 sm:px-4 py-4 sm:py-6">
                  <div className="flex text-center items-center text-2xl sm:text-3xl lg:text-4xl">
                    <span className="ml-1 sm:ml-2 text-xl sm:text-2xl lg:text-3xl  icons peach">
                      ⌘
                    </span>
                  </div>
                  <div className="flex-1 ml-2 min-w-0">
                    <h1 className="text-base font-bold sm:text-lg lg:text-xl">
                      02. Design & Strategy
                    </h1>
                    <p className="text-xs sm:text-sm lg:text-base">
                      We create wireframes, UI designs, and a clear development
                      strategy to shape your digital product.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex-1">
                <div className="flex  px-2 sm:px-4 py-4 sm:py-6">
                  <div className="flex text-center items-center text-2xl sm:text-3xl lg:text-4xl">
                    <span className="ml-1 sm:ml-2 text-xl sm:text-2xl lg:text-3xl  icons blue">
                      ↗
                    </span>
                  </div>
                  <div className="flex-1 ml-2 min-w-0">
                    <h1 className="text-base font-bold sm:text-lg lg:text-xl">
                      03. Development & Testing
                    </h1>
                    <p className="text-xs sm:text-sm lg:text-base">
                      Our development process transforms designs into functional
                      solutions while ensuring performance, responsiveness, and
                      quality.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex-1">
                <div className="flex  px-2 sm:px-4 py-4 sm:py-6">
                  <div className="flex text-center items-center text-2xl sm:text-3xl lg:text-4xl">
                    <span className="ml-1 sm:ml-2 text-xl sm:text-2xl lg:text-3xl  icons peach">
                      ⌘
                    </span>
                  </div>
                  <div className="flex-1 ml-2 min-w-0">
                    <h1 className="text-base font-bold sm:text-lg lg:text-xl">
                      04. Launch & Support
                    </h1>
                    <p className="text-xs sm:text-sm lg:text-base">
                      We deploy the final product, monitor its performance, and
                      provide ongoing support and improvements.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-justify "></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Aboutus