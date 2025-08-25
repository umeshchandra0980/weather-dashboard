import React, { useEffect, useState,useContext } from "react";

import { WeatherContext } from "../useContext/WeatherProvieder";
import Spinner from "../../Spinner/Spineer";
export default function FiveDayForecast() {
      const { query ,error} = useContext(WeatherContext);
  const [forecast, setForecast] = useState([]);

  const [lod,setLod] = useState(false)
  useEffect(() => {
    const fetchForecast = async () => {
      const apiKey = "e26a35ab16e9475f8be5d476241a8c68";

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${query}&units=metric&appid=${apiKey}`
      );
      const data = await res.json();

      
      const dailyData = data.list.filter((item) =>
        item.dt_txt.includes("12:00:00")
      );
      console.log(dailyData)
      setForecast(dailyData.slice(0, 5));
      setLod(true)
    };

    fetchForecast();
  }, [query]);

  const getDay = (dt) =>
       
    new Date(dt * 1000).toLocaleDateString("en-US", { weekday: "short" });
    {/* here i have used date for geting date for seeing exact date  */}

  return (
    <> 
    { lod && !error ? <> <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">5-Day Forecast</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
        {forecast.map((day, idx) => (
          <div
            key={idx}
            className="bg-white shadow-md rounded-2xl p-4 flex flex-col items-center"
          >
            <h3 className="font-semibold">{getDay(day.dt) } </h3>
               {/* here i have used slice for geting date for seeing exact date  */}
            <h4>{day.dt_txt.slice(0,11)}</h4>
            <img
              src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
              alt={day.weather[0].description}
              className="w-14 h-14"
            />
            <p className="text-sm capitalize">{day.weather[0].description}</p>
            <p className="mt-2 font-bold">
             {/* here i have used round because for without getting values wrough like float and also more presice */}
              {Math.round(day.main.temp_max)}° / {Math.round(day.main.temp_min)}°
            </p>
          </div>
        ))}
      </div>
      
    </div>
    </>
  :
  !error && <Spinner/>
}
</>
  )
}
