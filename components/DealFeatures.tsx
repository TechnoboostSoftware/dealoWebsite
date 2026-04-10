import React from "react";
import { GooglePlayButton, AppStoreButton } from "./AppButtons";
import { Search, MapPin, Heart, Navigation } from "lucide-react";
import womenImg from "./src/50-off.png";
import tag from "./src/tag.svg";

const WomanWithPhoneIllustration = () => (
  <svg
    viewBox="0 0 400 400"
    className="w-full h-full max-w-md mx-auto"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Deal Bubble */}
    <g transform="translate(-20, -10)">
      <circle cx="100" cy="120" r="60" fill="#FDBE34" />
      <text
        x="100"
        y="110"
        textAnchor="middle"
        fontSize="14"
        fontWeight="bold"
        fill="black"
        fontFamily="sans-serif"
      >
        <tspan x="100" dy="0">
          50% OFF
        </tspan>
        <tspan x="100" dy="16">
          ON FASHION
        </tspan>
        <tspan x="100" dy="16">
          APPARELS
        </tspan>
      </text>
      <circle
        cx="90"
        cy="190"
        r="8"
        fill="white"
        stroke="#1A1A1A"
        strokeWidth="1.5"
      />
      <circle
        cx="105"
        cy="210"
        r="5"
        fill="white"
        stroke="#1A1A1A"
        strokeWidth="1.5"
      />
    </g>

    {/* Woman Figure */}
    <g transform="translate(50, 50)">
      {/* Hair Back */}
      <path
        d="M150 100 C120 100 110 130 110 160 C110 180 100 190 90 200 C110 220 130 220 150 210"
        fill="#1A1A1A"
      />
      <path
        d="M190 100 C220 100 230 130 230 160 C230 180 240 190 250 200 C230 220 210 220 190 210"
        fill="#1A1A1A"
      />
      {/* Body/Shoulders */}
      <path
        d="M110 210 C80 230 70 280 70 320 H270 C270 280 260 230 230 210"
        fill="white"
        stroke="#1A1A1A"
        strokeWidth="2"
      />
      {/* Arms */}
      <path
        d="M80 280 C90 320 120 320 140 300"
        stroke="#1A1A1A"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M260 280 C250 320 220 320 200 300"
        stroke="#1A1A1A"
        strokeWidth="2"
        fill="none"
      />
      {/* Neck */}
      <path
        d="M150 200 V210 H190 V200"
        fill="white"
        stroke="#1A1A1A"
        strokeWidth="2"
      />
      {/* Head shape */}
      <path
        d="M130 100 H210 V180 C210 200 190 210 170 210 C150 210 130 200 130 180 V100"
        fill="white"
        stroke="#1A1A1A"
        strokeWidth="2"
      />
      {/* Hair Front */}
      <path d="M130 100 C130 100 130 150 110 180" fill="#1A1A1A" />
      <path d="M210 100 C210 100 210 150 230 180" fill="#1A1A1A" />
      <path d="M130 100 C150 120 190 120 210 100" fill="#1A1A1A" />
      {/* Face Features */}
      {/* Eyebrows */}
      <path
        d="M145 145 Q155 140 165 145"
        stroke="#1A1A1A"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M175 145 Q185 140 195 145"
        stroke="#1A1A1A"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Eyes */}
      <circle cx="155" cy="155" r="2" fill="#1A1A1A" />
      <circle cx="185" cy="155" r="2" fill="#1A1A1A" />
      {/* Nose */}
      <path
        d="M170 160 L165 170 H175"
        stroke="#1A1A1A"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Mouth (Smile) */}
      <path
        d="M155 180 Q170 190 185 180"
        stroke="#1A1A1A"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Phone */}
      <rect
        x="130"
        y="240"
        width="40"
        height="70"
        rx="4"
        fill="white"
        stroke="#1A1A1A"
        strokeWidth="2"
        transform="rotate(-10 150 275)"
      />
      <circle cx="152" cy="255" r="2" fill="#1A1A1A" /> {/* Camera hole */}
      {/* Hands */}
      <path
        d="M125 290 Q135 295 135 285"
        stroke="#1A1A1A"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M165 295 Q175 290 175 300"
        stroke="#1A1A1A"
        strokeWidth="2"
        fill="none"
      />
      {/* Dress Buttons */}
      <circle cx="170" cy="240" r="1.5" fill="#1A1A1A" />
      <circle cx="170" cy="260" r="1.5" fill="#1A1A1A" />
    </g>
  </svg>
);

const DealFeatures: React.FC = () => {
  return (
    <section className="w-full bg-white overflow-hidden ">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Main Heading */}
        <div className="text-center max-w-4xl mx-auto mb-8 lg:mb-10">
          <h2 className="text-4xl font-extrabold text-brand-dark mb-2  ">
            Never Miss a Deal in Your Neighborhood.
          </h2>
          <p className="text-gray-600">
            Discover genuine offers from nearby stores — electronics, fashion,
            restaurants, and more. No middlemen, no fake discounts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20 items-center">
          {/* Left Column: Illustration */}
          <div className="relative flex justify-center lg:justify-end pr-0 ">
            <img src={womenImg} className="w-[95%]" alt="" />
          </div>

          {/* Right Column: Content */}
          <div className="flex flex-col gap-2 col-span-2">
            <div className="prose prose-lg">
              <p className="text-gray-700 font-normal max-w-xl">
                Skip the hunt. Deals on the go curates genuine offers from shops
                near you. Whether it’s the latest smartphone sale, a new café
                discount, or a salon special — we make sure you never miss out.
              </p>
            </div>

            <div className="flex flex-col gap-2 mt-1">
              {/* Feature 1 */}
              <div className="flex items-center gap-2">
                <div className="mt-1">
                  <img src={tag} className="w-6 h-6" alt="" />
                </div>
                <div className="">
                  <span className="font-bold text-gray-900 ">Smart Search</span>
                  <span className="text-gray-700 italic">
                    {" "}
                    – Find deals by brand, store, or category.
                  </span>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-center gap-2">
                <div className="mt-1 ">
                  <img src={tag} className="w-6 h-6" alt="" />
                </div>
                <div>
                  <span className="font-bold text-gray-900 ">
                    Nearby Detection
                  </span>
                  <span className="text-gray-700 italic">
                    {" "}
                    – Auto-locate deals within your city, town, or even village.
                  </span>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex items-center gap-2">
                <div className="mt-1 ">
                  <img src={tag} className="w-6 h-6" alt="" />
                </div>
                <div>
                  <span className="font-bold text-gray-900 ">
                    Favorites & Alerts
                  </span>
                  <span className="text-gray-700 italic">
                    {" "}
                    – Save what you love and get reminders before offers expire.
                  </span>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="flex items-center gap-2">
                <div className="mt-1 ">
                  {/* Simulating the walking icon with standard Lucide */}
                  <img src={tag} className="w-6 h-6" alt="" />
                </div>
                <div>
                  <span className="font-bold text-gray-900 ">
                    Store Directions
                  </span>
                  <span className="text-gray-700 italic">
                    {" "}
                    – Navigate to the merchant in a tap.
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-2">
              <GooglePlayButton />
              <AppStoreButton />
            </div>
          </div>
        </div>

        {/* Bottom Quote */}
        <div className="mt-5 text-center">
          <p className="text-xl sm:text-2xl font-serif italic text-gray-800 relative inline-block px-8">
            <span className="text-brand-yellow text-4xl font-black absolute left-0 -top-2">
              “
            </span>
            Why browse ten websites when the best deals are right around the
            corner?
          </p>
        </div>
      </div>
    </section>
  );
};

export default DealFeatures;
