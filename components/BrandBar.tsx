import DmartLogo from "./src/dmart.svg";
import DecathlonLogo from "./src/decathlon.svg";
import KpnLogo from "./src/kpn.svg";
import ZaraLogo from "./src/zara.svg";
import SouledLogo from "./src/souled.svg";

const BrandBar = () => {
  return (
    <section className="relative overflow-hidden bg-white py-2">
      {/* Top Divider */}
      {/* LEFT FADE */}
      <div
        className="pointer-events-none absolute left-0 top-0 h-full w-10 md:w-32 
  bg-gradient-to-r from-white via-white/90 to-transparent z-10"
      />

      {/* RIGHT FADE */}
      <div
        className="pointer-events-none absolute right-0 top-0 h-full w-10 md:w-32 
  bg-gradient-to-l from-white via-white/90 to-transparent z-10"
      />
      {/* <div className="h-px bg-gray-200 w-full" /> */}

      {/* Logos */}
      {/* <div className="max-w-6xl py-3 mx-auto px-6">
        <div className="flex items-center gap-20 py-2 animate-marquee whitespace-nowrap">
          <img src={DmartLogo} alt="DMart" className="h-10 object-contain" />
          <img
            src={DecathlonLogo}
            alt="Decathlon"
            className="h-10 object-contain"
          />
          <img src={KpnLogo} alt="KPN Fresh" className="h-10 object-contain" />
          <img src={ZaraLogo} alt="Zara" className="h-10 object-contain" />
          <img
            src={SouledLogo}
            alt="The Souled Store"
            className="h-10 object-contain"
          />
          duplicate
          <img src={DmartLogo} alt="DMart" className="h-10 object-contain" />
          <img
            src={DecathlonLogo}
            alt="Decathlon"
            className="h-10 object-contain"
          />
          <img src={KpnLogo} alt="KPN Fresh" className="h-10 object-contain" />
          <img src={ZaraLogo} alt="Zara" className="h-10 object-contain" />
          <img
            src={SouledLogo}
            alt="The Souled Store"
            className="h-10 object-contain"
          />
        </div>
      </div> */}

      {/* Bottom Divider */}
      {/* <div className="h-px bg-gray-200 w-full" /> */}
    </section>
  );
};

export default BrandBar;
