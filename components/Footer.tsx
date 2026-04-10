import React from "react";
import { GooglePlayButton, AppStoreButton } from "./AppButtons";

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-black text-white py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          {/* Left Section */}
          <div>
            <nav className="flex gap-6 mb-6 text-sm">
              <a href="/#merchant" className="hover:text-gray-300 transition">
                Merchant
              </a>
              <a href="/#users" className="hover:text-gray-300 transition">
                Users
              </a>
              <a href="/#agent" className="hover:text-gray-300 transition">
                Agents
              </a>
              <a href="/terms" className="hover:text-gray-300 transition">
                Terms of Service
              </a>
              <a href="/privacy" className="hover:text-gray-300 transition">
                Privacy Policy
              </a>
            </nav>

            <p className="text-gray-400 text-sm leading-relaxed max-w-lg">
              &copy; {year} Deals on the go. Powered by TechnoBoost Services.
              <br />
              All rights reserved
            </p>
          </div>

          {/* Right Section */}
          <div className="flex flex-col items-start">
            <p className="font-medium mb-3 text-left">Get the App</p>

            <div className="flex flex-col gap-2">
              <a href="#">
                <GooglePlayButton />
              </a>

              <a href="#">
                <AppStoreButton />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;



