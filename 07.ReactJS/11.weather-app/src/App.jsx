import { useState } from "react";
import axios from "axios";

function App() {
  const [weatherData, setWeatherData] = useState({});

  const getWeather = async (event) => {
    event.preventDefault();

    const city = event.target.children[0].value;

    const response = await axios(
      `https://api.weatherapi.com/v1/current.json?key=60e0a3d2f152486e950213038260606&q=${city}`,
    );

    setWeatherData(response.data.current);
  };
  return (
    <>
      <form onSubmit={getWeather}>
        <input type="text" />
        <button>Get Weather</button>
      </form>

      {/* <div>{JSON.stringify(weatherData)}</div>*/}

      <p>Temperature: {weatherData?.temp_c}</p>
      <p>Wind Speed: {weatherData?.wind_kph}</p>
      <img src={weatherData?.condition?.icon} alt="" />
    </>
  );
}

export default App;
