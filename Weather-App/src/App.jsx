import { useState, useEffect } from "react";
import axios from "axios";

import clearBg from "./assets/bg_clear.jpg"
import cloudBg from "./assets/bg_cloud.jpg";
import rainBg from "./assets/bg_rain.jpg";
import fogBg from "./assets/bg_fog.jpg";

import clear_icon from "./assets/sunny-day.png";
import cloud_icon from "./assets/cloudy.png";
import rain_icon from "./assets/rainy.png";
import fog_icon from "./assets/fog.png";

import "./App.css";

function App(){

const [city, setCity] = useState("Delhi");
const [weather, setWeather] = useState(null);
const [bgImg, setBgImg] = useState(clearBg);

const API_KEY = "45e7278e9fd87900301561f53e42cca1";

useEffect(() => {
  fetchWeather(city);
}, []);

const fetchWeather = async (cityName) => {
  try {
    const res = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${API_KEY}`
    );
    setWeather(res.data);
  } catch (err) {
    console.error(err);
  }
};

const handleSearch = (e) => {
  e.preventDefault();
  fetchWeather(city);
};

let backgroundImage = clearBg;
if (weather) {
  switch (weather.weather[0].main) {
    case "Clear":
      backgroundImage = clearBg;
      break;
    case "Clouds":
      backgroundImage = cloudBg;
      break;
    case "Rain":
      backgroundImage = rainBg;
      break;
    case "Fog":
      backgroundImage = fogBg;
      break;
    default:
      backgroundImage = clearBg;
  }
}

  return (
    <>
    <div className="app"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        color:"white"
      }}
    >
      <div className="weather-card">
        <form onSubmit={handleSearch}>
          <input type="text" value={city} 
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search city..." />
          <button type="submit">Search</button>
        </form>
        {weather && (
          <>
            <h2>{weather.name}, {weather.sys.country}</h2>
            <p>{weather.weather[0].description}</p>
            <h1>{Math.round(weather.main.temp)}°C</h1>
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind: {weather.wind.speed} km/h</p>
          </>
        )}
      </div>
    </div>
          </>
  )
}

export default App
