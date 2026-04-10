import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./src/logo2.png";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const [isScrolled, setIsScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 0); // 👈 change happens immediately after scroll
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  return (
<nav
  className={`fixed top-0 w-full z-50 transition-all duration-300
  ${isScrolled ? "bg-white shadow-md" : "bg-transparent"}`}
>
  <div className="max-w-[1440px] mx-auto py-2 px-4 sm:px-8 lg:px-12 flex items-center justify-between">

    {/* Logo & Links Group */}
    <div className="flex items-center gap-12">
      <a href="/">
        <img src={Logo} className="w-32 cursor-pointer" alt="" />
      </a>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8">
        <a href="#merchant" className="text-sm font-medium text-gray-700 hover:text-black">Merchant</a>
        <a href="#users" className="text-sm font-medium text-gray-700 hover:text-black">Users</a>
        <a href="#agent" className="text-sm font-medium text-gray-700 hover:text-black">Agents</a>
      </div>
    </div>

    {/* Desktop Buttons */}
    <div className="hidden md:flex items-center gap-4">
      <button
        onClick={() => {
          window.location.href = "https://app.dealsonthego.in/auth/login?source=agent";
        }}
        className="px-6 py-2.5 rounded-full border border-gray-200 text-sm font-medium bg-white"
      >
        Join as Agent
      </button>

      <button
        onClick={() => {
          window.location.href = "https://app.dealsonthego.in/auth/login?source=merchant";
        }}
        className="px-6 py-2.5 rounded-full bg-brand-yellow text-black text-sm font-medium"
      >
        Register as Merchent
      </button>
    </div>

    {/* Mobile Menu Toggle */}
    <button
      className="md:hidden p-2 text-gray-600"
      onClick={() => setIsOpen(!isOpen)}
    >
      {isOpen ? <X size={24} /> : <Menu size={24} />}
    </button>

    {/* Mobile Dropdown */}
    {isOpen && (
      <div className="absolute top-full left-0 w-full bg-white shadow-lg border-t md:hidden flex flex-col p-4 gap-4 z-50">
        <a href="#merchant" className="text-sm font-medium text-gray-700">Merchant</a>
        <a href="#users" className="text-sm font-medium text-gray-700">Users</a>
        <a href="#agent" className="text-sm font-medium text-gray-700">Agents</a>

        <div className="flex flex-col gap-3 mt-2">
          <button
            onClick={() => {
              window.location.href = "https://app.dealsonthego.in/auth/login?source=agent";
            }}
            className="w-full px-6 py-2.5 rounded-full border border-gray-200 text-sm font-medium"
          >
            Join as Agent
          </button>

          <button
            onClick={() => {
              window.location.href = "https://app.dealsonthego.in/auth/login?source=merchant";
            }}
            className="w-full px-6 py-2.5 rounded-full bg-brand-yellow text-black text-sm font-medium"
          >
            Register as Merchent
          </button>
        </div>
      </div>
    )}
  </div>
</nav>




  );
};

export default Navbar;
