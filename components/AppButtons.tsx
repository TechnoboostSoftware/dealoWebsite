import React from "react";
import { Play } from "lucide-react";
import playStore from "./src/playstore.svg";
import appStore from "./src/appstore.svg";

export const GooglePlayButton: React.FC = () => (
  <button className="text-white hover:opacity-90 transition-opacity cursor-pointer">
    <img src={playStore} alt="" />
  </button>
);

export const AppStoreButton: React.FC = () => (
  <button className="text-white hover:opacity-90 transition-opacity cursor-pointer">
    <img src={appStore} alt="" />
  </button>
);
