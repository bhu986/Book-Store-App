import React from "react";
import banner from "../assets/banner.jpg";

function Banner() {
  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10">

   
      <div className="w-full md:w-1/2 mt-12 md:mt-32">
        <div className="space-y-6">
          <h1 className="text-4xl font-bold">
            Hello, welcome here to learn something{" "}
            <span className="text-pink-500">new everyday!!!</span>
          </h1>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>

          <label className="input validator flex items-center gap-2">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <input type="email" placeholder="Enter email" required />
          </label>

          <button className="btn bg-pink-500 text-white px-6">
            Get Started
          </button>
        </div>
      </div>

  
      <div className="w-full md:w-1/2 flex justify-center items-center mt-10 md:mt-0">
        <img
          src={banner}
          alt="banner"
          className="max-w-full h-auto"
        />
      </div>

    </div>
  );
}

export default Banner;
