import React from "react";
import Hero from "../components/Hero";
import BrandBar from "../components/BrandBar";
import PlatformFeatures from "../components/PlatformFeatures";
import DealFeatures from "../components/DealFeatures";
import MerchantSection from "../components/MerchantSection";
import AgentSection from "../components/AgentSection";
import Testimonials from "../components/Testimonials";
import AppDownloadSection from "../components/AppDownloadSection";

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <BrandBar />
      <PlatformFeatures />
      <div id="users">
        <DealFeatures />
      </div>
      <div id="merchant">
        <MerchantSection />
      </div>
      <div id="agent">
        <AgentSection />
      </div>
      <Testimonials />
      <AppDownloadSection />
    </>
  );
};

export default Home;
