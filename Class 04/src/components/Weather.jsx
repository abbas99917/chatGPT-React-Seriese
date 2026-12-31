
import React from "react";
import {
  WiHumidity,
  WiStrongWind,
  WiBarometer,
  WiHorizon,
} from "react-icons/wi";

import WeatherCard from "./WeatherCard";

const Weather = ({ weather }) => {
  return (
    <div className="grid grid-cols-2 gap-3 mt-6">

      <WeatherCard
        icon={<WiHumidity className="text-blue-500 text-4xl" />}
        title="Humidity"
        value={`${weather.current.humidity}%`}
      />

      <WeatherCard
        icon={<WiStrongWind className="text-indigo-500 text-4xl" />}
        title="Wind Speed"
        value={`${weather.current.wind_kph} km/h`}
      />

      <WeatherCard
        icon={<WiBarometer className="text-purple-500 text-4xl" />}
        title="Pressure"
        value={`${weather.current.pressure_mb} mb`}
      />

      <WeatherCard
        icon={<WiHorizon className="text-orange-500 text-4xl" />}
        title="Visibility"
        value={`${weather.current.vis_km} km`}
      />

    </div>
  );
};

export default Weather;
