
import React from "react";

const WeatherInfo = ({ weather }) => {
  return (
    <div className="mt-6 text-center">

      <h2 className="text-2xl font-bold text-gray-800">
        {weather.location.name}
      </h2>

      <p className="text-sm text-gray-500">
        {weather.location.country}
      </p>

      <div className="flex items-center justify-center gap-4 mt-4">

        <img
          src={`https:${weather.current.condition.icon}`}
          alt={weather.current.condition.text}
          className="w-24 h-24"
        />

        <div className="text-left">
          <h2 className="text-6xl font-bold text-gray-800">
            {Math.round(weather.current.temp_c)}°
          </h2>

          <p className="text-gray-500">
            {weather.current.condition.text}
          </p>

          <p className="text-sm text-gray-500">
            Feels like {weather.current.feelslike_c}°C
          </p>
        </div>

      </div>
    </div>
  );
};

export default WeatherInfo;
