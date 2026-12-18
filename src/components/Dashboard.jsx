import React from 'react'

const Dashboard = () => {
  return (
    <div className="h-screen bg-[#f3f6ef] py-6 sm:py-8 lg:py-10 mt-10 mb-4 w-full px-4 sm:px-6  mx-auto">
      <div className="flex flex-col lg:flex-row max-w-6xl mt-4 mx-auto gap-6 lg:gap-10 lg:text-start text-center ">
        <div className="flex-1 lg:flex-row max-w-3xl mt-4 mx-auto gap-6 lg:gap-10  ">
          <p>THE CALMER WAY TO GET WORK DONE</p>
          <h1 className="text-6xl   mt-2 font-extrabold ">
           
          </h1>
          
        </div>
        <div className="flex-1 lg:flex-row max-w-3xl mt-4 mx-auto gap-6 lg:gap-10 ">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl mb-2 px-4 mt-2 font-extrabold ">
            hh          </h1>
        </div>
      </div>
      <div className=" mt-10 w-full mx-auto">
        <hr className="text-indigo-800/20" />
      </div>
      <div className="text-center mt-10 w-full ">
        <p>TEAMS MOVE FORWARD WITH TASKFLOW</p>
        <div className="flex ">
          {/* <ul className="flex text-xl mt-10 mx-auto text-[oklch(70.9%_0.01_56.259)] sm:flex md:flex-col  font-semibold gap-60"> */}
          <ul className="flex flex-col mt-10 md:flex-row items-center justify-center flex-wrap gap-6 md:gap-12 lg:gap-24 xl:gap-36 mx-auto text-lg md:text-xl font-semibold text-[oklch(70.9%_0.01_56.259)]">
            <li>NorthStar</li>
            <li>Layers</li>
            <li>Vertex</li>
            <li>Orbit</li>
            <li>Brightside</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard
