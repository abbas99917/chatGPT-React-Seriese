
import React, { useEffect, useState } from "react";

import Header from "./Header";
import SearchBar from "./SearchBar";
import WeatherInfo from "./WeatherInfo";
import Weather from "./Weather";

const WeatherApp = () => {

  const key = "d58fff3c29f24ecb95d150759263112";

  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [city, setCity] = useState("Peshawar");
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (searchCity) => {
    if (!searchCity.trim()) {
      setError("Please enter a city name");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const ApiURL = `https://api.weatherapi.com/v1/current.json?key=${key}&q=${encodeURIComponent(searchCity)}`;

      const response = await fetch(ApiURL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || "City not found");
      }

      setWeather(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather("Peshawar");
  }, []);

  const handleSearch = () => {
    fetchWeather(city);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-sky-100 via-blue-100 to-indigo-200 flex justify-center items-center p-3">

      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-5 border border-white">

        <Header />

        <SearchBar
          city={city}
          setCity={setCity}
          handleSearch={handleSearch}
        />

        {loading && (
          <p className="text-center text-blue-500 mt-5">
            Loading weather...
          </p>
        )}

        {error && (
          <p className="text-red-500 text-sm text-center mt-4">
            {error}
          </p>
        )}

        {weather && !loading && (
          <>
            <WeatherInfo weather={weather} />
            <Weather weather={weather} />
          </>
        )}

        <p className="text-center text-gray-400 text-xs mt-5">
          Weather data powered by WeatherAPI
        </p>

      </div>
    </div>
  );
};

export default WeatherApp;
