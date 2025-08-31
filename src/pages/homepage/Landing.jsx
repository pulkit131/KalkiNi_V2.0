import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import CCTV from "../../assets/cctv.jpg";

const Landing = () => {
  const features = [
    { title: "Smart Surveillance" },
    { title: "24*7 Protection" },
    { title: "Violence flagging" },
    { title: "Automated Monitoring" },
  ];

  // Double the features array for seamless infinite scroll
  const doubleFeatures = [...features, ...features];

  return (
    <div className="w-full h-screen relative overflow-hidden bg-[#000106]">
      {/* Gradient Blobs */}
      <div className="absolute w-[184px] h-[159px] left-[1256px] top-[681px] opacity-80 bg-[#763AF5] rounded-full blur-[131px] shadow-[262px_262px_262px] z-0" />
      <div className="absolute w-[299px] h-[274px] left-[65px] top-[566px] opacity-70 bg-[#763AF5] rounded-full blur-[179.6px] shadow-[359.2px_359.2px_359.2px] z-0" />
      <div className="absolute w-[250px] h-[222px] left-[523px] top-[78px] opacity-60 bg-[#A604F2] rounded-full blur-[177.7px] shadow-[355.4px_355.4px_355.4px] z-0" />

      {/* Main flex content */}
<div className="relative z-10 flex flex-col-reverse lg:flex-row items-center justify-between h-full px-6 lg:px-20 pt-24 lg:pt-0 pb-36">

        {/* Left Text Section */}
        <div className="w-full lg:w-1/2 text-white max-w-2xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Let Your CCTV Watch <br /> and Think for you!
          </h1>

          <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 mb-8 leading-relaxed">
            Effortless security powered by intelligence,
            <br /> built to earn your trust.
          </p>

          <button className="group bg-gray-800 bg-opacity-50 backdrop-blur-sm hover:bg-opacity-70 text-white px-6 py-3 rounded-lg font-medium text-base transition-all duration-300 flex items-center gap-3 border border-gray-600 border-opacity-30 hover:border-opacity-60">
            PROTECT NOW
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </button>
        </div>

        {/* Right Image */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end items-center">
          <img
            src={CCTV}
            alt="CCTV"
            className="h-full w-full object-cover opacity-80"
          />
        </div>
      </div>
{/* Feature Slider at Bottom */}
<div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden z-20">
  <div className="w-[200%] flex gap-10 whitespace-nowrap animate-scroll-left gap-20 mr-200 hover:[animation-play-state:paused]">
    {[...doubleFeatures, ...doubleFeatures].map((feature, index) => (
      <div
        key={index}
        className="flex items-center space-x-3 bg-black bg-opacity-60 backdrop-blur-sm rounded-lg px-12 py-4 text-white hover:bg-opacity-80 transition-all duration-300 cursor-pointer border border-gray-600 border-opacity-30 hover:border-opacity-60 min-w-max "
      >
        <span className="font-medium text-base sm:text-lg">{feature.title}</span>
        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
      </div>
    ))}
  </div>
</div>




    </div>
  );
};

export default Landing;
