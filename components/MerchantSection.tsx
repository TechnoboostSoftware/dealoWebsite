import React from "react";
import { Tag, Globe, MessageSquare, Image } from "lucide-react";
import { ShopBackground, MerchantChar } from "./Illustrations";
import merchant from "./src/merchnats.png";

const MerchantSection: React.FC = () => {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center">
          <h2 className="text-4xl font-extrabold text-brand-dark mb-3 tracking-tight leading-[1.1]">
            Turn Walk-Ins into Loyal Customers.
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto">
            Showcase your discounts to people who actually live nearby. Deals on
            the go lets every store — from city malls to small town boutiques —
            reach real buyers locally.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20 mt-10 items-center">
          {/* Left Column: Illustration */}
          <div className="relative flex justify-center lg:justify-end  order-1">
            <div className="w-full max-w-md aspect-[4/3]"></div>
            <img src={merchant} className="w-[95%]" alt="" />
          </div>

          {/* Right Column: Content */}
          <div className="flex flex-col gap-8 order-2 col-span-2">
            <p className="text-gray-600">
              Create visibility for your store offers in your neighborhood and
              attract more walk-ins.
            </p>
            <div className="flex flex-col gap-2">
              <FeatureItem
                icon={<Tag className="w-4 h-4 text-white" />}
                title="Create Offers in Minutes"
                desc="No tech skills required."
              />
              <FeatureItem
                icon={<Globe className="w-4 h-4 text-white" />}
                title="Multi-Store Management"
                desc="Manage multiple branches from one dashboard."
              />
              <FeatureItem
                icon={<MessageSquare className="w-4 h-4 text-white" />}
                title="Customer Insights"
                desc="See what offers your customers like most."
              />
              <FeatureItem
                icon={<Image className="w-4 h-4 text-white" />}
                title="Visual Promotions"
                desc="Add images and expiration dates to boost engagement."
              />
            </div>

            <div className="">
              <button onClick={() => {
    window.location.href = "https://app.dealsonthego.in/auth/login?source=merchant";
  }} className="px-8 py-3 rounded-full bg-brand-yellow text-black font-bold text-sm hover:bg-yellow-400 transition-colors shadow-sm">
                Register as Merchent
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Quote */}
        <div className="mt-5 text-center  mx-auto">
          <p className="text-xl sm:text-2xl font-serif italic text-gray-800 relative inline-block px-8">
            <span className="text-brand-yellow text-4xl font-black absolute left-0 -top-2">
              “
            </span>
            We posted our first Deals on the go offer in 3 minutes. Customers
            started visiting the same day!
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
  <div className="flex items-start gap-3">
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

export default MerchantSection;
