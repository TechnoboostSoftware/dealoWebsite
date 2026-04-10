import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import TermsOfService from "./components/TermsOfService";
import PrivacyPolicy from "./components/PrivacyPolicy";
import Home from "./pages/Home";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-white overflow-x-hidden flex flex-col font-sans text-brand-dark">
        <Navbar />
        <div
          className="absolute top-0 right-0 w-[300px] h-[300px]  md:w-[500px] md:h-[500px] 
                    bg-[radial-gradient(circle_at_top_right,#FFB20B,transparent_65%)]
                    opacity-40 pointer-events-none"
        ></div>

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
