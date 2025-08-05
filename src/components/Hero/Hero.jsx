import React from "react";
import { assets } from "../../assets/assets";

const Hero = () => {
  return (
    <div className="bg-red-200 min-h-screen flex items-center">
      <div className="w-full max-w-screen-xl mx-auto px-6 sm:px-10 lg:px-28 py-12 flex flex-col lg:flex-row items-center justify-between gap-10">
        
        {/* Text Content */}
        <div className="text-left lg:text-left lg:max-w-2xl flex-1">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight mb-6">
            Remove Backgrounds 100% Automatically in 5 Seconds with One Click
          </h2>

          <p className="text-lg sm:text-xl text-gray-700 mb-4">
            Remove backgrounds 100% automatically in 5 seconds with one click.
          </p>

          <p className="text-base sm:text-lg text-gray-600">
            Whether you're making a background transparent (PNG), adding white,
            extracting the subject, or getting a clean cutout – do it all with
            remove.bg, the AI background remover for professionals.
          </p>
        </div>

        {/* Logo Image (Responsive Height) */}
        <div className="flex-1 flex items-center justify-center lg:justify-end">
          <img
            src={assets.hand}
            alt="Remove.bg Logo"
            className="h-full max-h-[400px] w-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;


