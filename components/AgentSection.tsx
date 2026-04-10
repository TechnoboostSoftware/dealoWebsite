import React from "react";
import { Briefcase, Banknote, FileText, Compass } from "lucide-react";
import { ShopBackground, MerchantChar, AgentChar } from "./Illustrations";
import agent from "./src/agents.png";

const AgentSection: React.FC = () => {
  return (
    <section className="w-full bg-white mb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center">
          <h2 className="text-4xl  font-extrabold text-brand-dark mb-2 tracking-tight leading-[1.1]">
            Empower Local Businesses, Earn More
          </h2>
          <p className="text-gray-600 mb-4">
            Help stores in your area go digital — and get paid for every
            onboarded merchant.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20 items-center">
          {/* Left Column: Illustration */}
          <div className="relative flex justify-center lg:justify-end">
            <img src={agent} className="w-[95%]" alt="" />
          </div>

          {/* Right Column: Content */}
          <div className="flex flex-col gap-8 order-2 col-span-2 mt-8">
            <p className="text-gray-600">
              Be the bridge between offline stores and digital visibility. As a
              Deals on the go Field Agent, you’ll onboard merchants, help them
              publish offers, and earn per activation.
            </p>
            <div className="flex flex-col gap-2">
              <FeatureItem
                icon={<Briefcase className="w-4 h-4 text-white" />}
                title="Work Locally"
                desc="Choose your own city or region."
              />
              <FeatureItem
                icon={<Banknote className="w-4 h-4 text-white" />}
                title="Earn Commission per Merchant"
                desc="Transparent payout structure."
              />
              <FeatureItem
                icon={<FileText className="w-4 h-4 text-white" />}
                title="Simple Web App"
                desc="Register merchants in minutes."
              />
              <FeatureItem
                icon={<Compass className="w-4 h-4 text-white" />}
                title="Grow Network"
                desc="Get recognition for your top performance."
              />
            </div>

            <div className="">
              <button onClick={() => {
    window.location.href = "https://app.dealsonthego.in/auth/login?source=agent";
  }} className="px-8 py-3 rounded-full bg-brand-yellow text-black font-bold text-sm hover:bg-yellow-400 transition-colors shadow-sm">
                Register as Agent
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Quote */}
        <div className="mt-5 text-center ">
          <p className="text-xl sm:text-2xl font-serif italic text-gray-800 relative inline-block px-8">
            <span className="text-brand-yellow text-4xl font-black absolute left-0 -top-2">
              “
            </span>
            I onboarded 50+ shops in my town within a month — and got paid for
            every one!
          </p>
        </div>
      </div>
    </section>
  );
};

const FeatureItem: React.FC<{
  icon: React.ReactNode;
  title: string;
  desc: string;
}> = ({ icon, title, desc }) => (
  <div className="flex items-center gap-3">
    <div className="mt-1 bg-brand-yellow p-1 rounded-full shrink-0 flex items-center justify-center w-6 h-6 rotate-45">
      <div className="-rotate-45">{icon}</div>
    </div>
    <div>
      <span className="font-bold text-brand-yellow">{title}</span>
      <span className="text-gray-900 font-bold"> – </span>
      <span className="text-gray-900 font-medium italic">{desc}</span>
    </div>
  </div>
);

export default AgentSection;
