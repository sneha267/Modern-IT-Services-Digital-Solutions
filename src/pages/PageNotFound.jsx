// import React from 'react'
import {useNavigate} from "react-router-dom"
import {MoveLeft} from "lucide-react"
const PageNotFound = () => {
  const navigate = useNavigate()
  return (
    <div className="mt-10 h-screen  bg-yellow-100/50 mb-4 text-black max-w-full px-10">
      <button
        className="rounded hover:text-black px-5 py-1 text-bold border-3 border-yellow-500 hover:bg-yellow-500  transition-transform cursor-pointer duration-300 ease-in-out hover:scale-104"
        onClick={() => navigate("/")}
      >
        <MoveLeft
          size={40}
          className="text-yellow-500 hover:text-black"
          strokeWidth={1.5}
          nonScalingStroke
        />
      </button>
      <div className="mt-10 h-screen text-6xl bg-white mb-4 text-center  text-gray-500 max-w-full px-4 mt-2 mx-auto">
        <h1>
          Page Not Found <br />
          <br />
          404
        </h1>
      </div>
    </div>
  );
}

export default PageNotFound;
