import React from "react";
import { GooglePlayButton, AppStoreButton } from "./AppButtons";
import halfAndroid from "./src/iPhone 14 Pro footer.png";
import fullAndroid from "./src/Phone Mockup footer.png";

const AppDownloadSection: React.FC = () => {
  return (
    <section className="w-full bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-4xl mt-5 font-extrabold text-gray-900 leading-tight mb-6">
              Start Saving Today.
            </h2>

            <p className="text-lg text-gray-700 max-w-xl mb-10">
              Download the Deals on the go app and see the best deals around you
              — instantly, free, and ad-free.
            </p>

            <div>
              <p className="text-lg font-semibold mb-4">Get the App</p>

              <div className="flex flex-wrap gap-4">
                {/* Google Play */}
                <a href="#" aria-label="Google Play">
                  <GooglePlayButton />
                </a>

                {/* App Store */}
                <a href="#" aria-label="App Store">
                  <AppStoreButton />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Background Phone (blur / shadow effect) */}
            <img
              src={halfAndroid}
              alt=""
              className="hidden lg:block absolute -top-10 right-[12rem] w-[280px] opacity-70"
            />

            {/* Main Phone */}
            <img
              src={fullAndroid}
              alt="App preview"
              className="w-[260px] sm:w-[300px] lg:w-[340px] drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownloadSection;
