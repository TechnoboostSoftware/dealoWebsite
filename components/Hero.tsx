import React from "react";
import mobileImg from "./src/iPhone 14 Pro.png";
import tag from "./src/tag-2.svg";
import { GooglePlayButton, AppStoreButton } from "./AppButtons";

const Hero: React.FC = () => {
  return (
    <section className="relative max-w-7xl mx-auto px-4 md:px-16 pt-28 mb-16 grid md:grid-cols-2 gap-14 items-center">
      {/* LEFT CONTENT */}
      <div>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-gray-900">
          Discover the Best <br />
          Local Offers — <br />
          Anytime, Anywhere.
        </h1>

        <p className="mt-5 text-gray-600 max-w-md">
          From electronics to dining, find real-time deals from nearby stores.
          No coupons. No spam. Just savings.
        </p>

        {/* Store Buttons */}
        <div className="flex gap-4 mt-8">
          <GooglePlayButton />
          <AppStoreButton />
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="relative flex justify-center">
        <img
          src={mobileImg}
          alt="Mobile App"
          className="w-[280px] md:w-[420px] drop-shadow-2xl relative z-10 "
        />
      </div>

      {/* 50% OFF BANNER */}
      <div className="absolute left-[-3rem] bottom-[4rem] w-[120%] -rotate-6 overflow-hidden">
        <div className="relative bg-[#ffb20b] py-12 md:py-16 flex items-center">
          {/* Left tag icon */}
          <img
            src={tag}
            alt="tag"
            className="absolute left-10 md:left-12 w-8 md:w-16 opacity-80"
          />

          {/* Text */}
          <div className="absolute left-20 md:left-32">
            <p className="text-white/80 text-3xl md:text-5xl font-extrabold tracking-wider">
              50% <span className="font-medium"> off at local stores</span>
            </p>
          </div>
          <div
            className="absolute left-[16rem] w-[300px] h-[300px]  md:w-[500px] md:h-[500px] 
                  bg-[radial-gradient(circle_at_top_right,#FFB20B,transparent_90%)]
                   pointer-events-none"
          ></div>
          <div
            className="absolute left-[16rem] w-[300px] h-[300px]  md:w-[500px] md:h-[500px] 
                  bg-[radial-gradient(circle_at_top_right,#FFB20B,transparent_90%)]
                   pointer-events-none"
          ></div>

          {/* Right tag icon */}
          <img
            src={tag}
            alt="tag"
            className="absolute right-10 md:right-[42rem] w-8 md:w-16 opacity-80"
          />
          <div className="absolute right-[-4rem] hidden md:block">
            <p className="text-white/80 text-3xl md:text-5xl font-extrabold tracking-wider">
              50% <span className="font-medium"> off at local stores</span>
            </p>
          </div>
          <div
            className="absolute right-[-4rem] w-[300px] h-[300px]  md:w-[500px] md:h-[500px] 
                  bg-[radial-gradient(circle_at_top_right,#FFB20B,transparent_90%)]
                   pointer-events-none"
          ></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
