import { useContext, useEffect, useState } from "react";
import { WeatherContext } from "../useContext/WeatherProvieder";
import Spinner from "../../Spinner/Spineer";

export default function Weather() {
  
    const { query,   setLoading,setError,error} = useContext(WeatherContext);
  const [data, setData] = useState(null);
  // const [error, setError] = useState(null);


  useEffect(() => {
    if (query.length < 3) return; 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=e26a35ab16e9475f8be5d476241a8c68&units=metric`;

    const fetchWeather = async () => {
      try {
        const response = await fetch(url);
        const result = await response.json();
       
      if (result.cod !== 200) {
        setError(result.message)
        setData(null)
    
      }
   
         else {
          setData(result);
          console.log(result)
          setError(null);
       
          setLoading(true)
        }
      } 
      
    catch (err) {
      console.log("data here failed",err)
        setError("Failed to fetch weather");
        setData(null);
      }
    };

    fetchWeather();
  }, [query]);

  return (
    <div>
      {error && <p className="text-red-500 text-center mt-4">{error}</p>}   
     
      {data ? (
        // <div className="max-w-md mx-auto mt-10 p-6 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-2xl shadow-lg">
        //   <h1 className="text-2xl font-bold text-center mb-4">
        //     {data.name}, {data.sys.country}
        //   </h1>

        //   <div className="flex justify-between items-center">
        //     <div>
        //       <p className="text-5xl font-bold">{Math.round(data.main.temp)}°C</p>
        //       <p className="capitalize">{data.weather[0].description}</p>
        //     </div>
        //     <img
        //       src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
        //       alt="weather icon"
        //       className="w-20 h-20"
        //     />
        //   </div>

        //   <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
        //     <p>Feels like: <span className="font-semibold">{Math.round(data.main.feels_like)}°C</span></p>
        //     <p>Humidity: <span className="font-semibold">{data.main.humidity}%</span></p>
        //     <p>Pressure: <span className="font-semibold">{data.main.pressure} hPa</span></p>
        //     <p>Wind: <span className="font-semibold">{data.wind.speed} m/s</span></p>
        //   </div>
        // </div>
        <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl shadow-xl p-6 text-white max-w-3xl mx-auto">
     
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold">{data.name}, {data.sys.country}</h2>
            <p className="capitalize">{data.weather[0].description}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 bg-orange-500 rounded-full"></span>
            <h1 className="text-4xl font-bold">{Math.round(data.main.temp)}°C</h1>
          </div>
        </div>
  
       
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-blue-500/40 rounded-lg p-4 text-center">
            <p className="text-sm">Feels like</p>
            <p className="font-bold text-lg">{Math.round(data.main.feels_like)}°C</p>
          </div>
          <div className="bg-blue-500/40 rounded-lg p-4 text-center">
            <p className="text-sm">Humidity</p>
            <p className="font-bold text-lg">{data.main.humidity}%</p>
          </div>
          <div className="bg-blue-500/40 rounded-lg p-4 text-center">
            <p className="text-sm">Wind</p>
            <p className="font-bold text-lg">{Math.round(data.wind.speed * 3.6)} km/h</p>
          </div>
          <div className="bg-blue-500/40 rounded-lg p-4 text-center">
            <p className="text-sm">Visibility</p>
            <p className="font-bold text-lg">{(data.visibility / 1000).toFixed(1)} km</p>
          </div>
        </div>
  
        {/* Sunrise & Sunset */}
        <div className="flex justify-between mt-6 text-sm">
          {/* <p> Sunrise: {sunrise}</p>
          <p>Sunset: {sunset}</p> */}
        </div>
      </div>
      ) : (
        !error && <Spinner/>
      
      )
      
      }
    </div>
  );
}
