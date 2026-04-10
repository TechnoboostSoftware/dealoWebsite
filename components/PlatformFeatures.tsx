import React from "react";
import {
  ShopBackground,
  MerchantChar,
  CustomerChar,
  AgentChar,
} from "./Illustrations";
import customers from "./src/customer.png";
import merchants from "./src/merchnats.png";
import agents from "./src/agents.png";

const PlatformFeatures: React.FC = () => {
  return (
    <section className="w-full bg-white py-20 ">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header Section */}
        <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-24">
          <h2 className="text-4xl font-extrabold text-brand-dark mb-6 tracking-tight leading-[1.1]">
            A Smart Platform for Real-World <br className="hidden sm:block" />{" "}
            Businesses
          </h2>
          <p className="text-gray-600 max-w-4xl mx-auto">
            Connects local merchants with nearby customers through verified
            agents. It’s not e-commerce — it’s a discovery platform for
            real-world offers, discounts, and events.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
          {/* Feature 1: Customers */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-full max-w-[320px] aspect-[4/3] mb-4 relative flex items-end justify-center transition-transform duration-300 group-hover:scale-105">
              <img src={customers} alt="" />
            </div>
            <h3 className="text-2xl font-bold text-brand-dark mb-2">
              Customers
            </h3>
            <p className="text-gray-500 font-medium">
              Browse local deals easily
            </p>
          </div>

          {/* Feature 2: Merchants */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-full max-w-[320px] aspect-[4/3] mb-4 relative flex items-end justify-center transition-transform duration-300 group-hover:scale-105">
              <img src={merchants} alt="" />
            </div>
            <h3 className="text-2xl font-bold text-brand-dark mb-2">
              Merchants
            </h3>
            <p className="text-gray-500 font-medium">Add offers in minutes</p>
          </div>

          {/* Feature 3: Agents */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-full max-w-[320px] aspect-[4/3] mb-4 relative flex items-end justify-center transition-transform duration-300 group-hover:scale-105">
              <img src={agents} alt="" />
            </div>
            <h3 className="text-2xl font-bold text-brand-dark mb-2">Agents</h3>
            <p className="text-gray-500 font-medium">
              Onboard stores from any town
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformFeatures;
