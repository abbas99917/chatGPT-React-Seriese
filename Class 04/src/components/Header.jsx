
import React from "react";
import { WiDaySunny } from "react-icons/wi";

const Header = () => {
  return (
    <div className="flex items-center justify-center gap-2 mb-6">
      <WiDaySunny className="text-yellow-500 text-5xl" />
      <h1 className="text-3xl font-bold text-gray-800">
        Weatherly
      </h1>
    </div>
  );
};

export default Header;
