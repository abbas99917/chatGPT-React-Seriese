
import React from "react";

const WeatherCard = ({ icon, title, value }) => {
  return (
    <div className="bg-blue-50 rounded-2xl p-4 flex flex-col items-center justify-center shadow-sm">

      <div>{icon}</div>

      <p className="text-sm text-gray-500 mt-2">
        {title}
      </p>

      <h3 className="text-lg font-bold text-gray-800 mt-1">
        {value}
      </h3>

    </div>
  );
};

export default WeatherCard;
