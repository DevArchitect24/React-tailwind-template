import React from "react";
import { TypeAnimation } from "react-type-animation";

const Content = () => {
  return (
    <div className="text-white">
      <div className="flex flex-col text-center justify-center w-full h-screen  mt-[-96px] mx-auto max-w-[800px]">
        <p className="text-lime-600 font-bold p-2 md:text-3xl sm:text-2xl text-xl">
          Learn React with me
        </p>
        <h1 className="font-bold md:text-6xl sm:text-5xl text-3xl md:py-6">
          React is fun to learn!
        </h1>
        <div className="flex justify-center items-center">
          <p className="md:text-5xl sm:text-3xl text-xl font-bold ">
            First you must learn
          </p>
          {/* <TypeAnimation
            className="md:text-5xl sm:text-3xl text-xl font-bold  pl-2"
            strings={}
            typeSpeed={120}
            backSpeed={140}
            loop
          /> */}
          <TypeAnimation
            sequence={["HTML", 1000, "CSS", 1000, "JavaScript", 1000]}
            speed={20}
            className="md:text-5xl sm:text-3xl text-xl font-bold pl-2"
            repeat={Infinity}
          />
        </div>
        <button className="bg-lime-600 text-black mx-auto py-3 my-6 font-medium  w-[150px] rounded-md">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Content;
