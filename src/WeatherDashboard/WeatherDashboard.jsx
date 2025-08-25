import React from 'react'
import SearchBar from './SearchBar'
import RecentSearches from './RecentSearches'
import Weather from './Weather'
import ForecastCard from './ForecastCard'
import Spinner from '../../Spinner/Spineer'
import { useContext } from 'react'
import { WeatherContext } from "../useContext/WeatherProvieder";
export default function WeatherDashboard() {
     const { query,   setLoading,loading,error} = useContext(WeatherContext);
  return (
 
       <div className=" bg-[url('https://static.vecteezy.com/system/resources/thumbnails/042/195/725/small_2x/ai-generated-rainy-sky-background-free-photo.jpg')] bg-cover min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 ">
        <div className="max-w-6xl mx-auto">
       
        <div className="text-center mb-8">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Weather Dashboard
          </h1>
          <p className="text-lg text-gray-600">
            Get current weather conditions and 5-day forecasts for any city
          </p>
        </div>

        
        <SearchBar />

       
        <RecentSearches
    
        />

      
    

      
        
         
       
            
          {query ?
          <> 
             <Weather/>
           < ForecastCard  />
           </>
           : <p className='flex justify-center'>Search for the location</p>
          }
           
   

    </div>
    </div>
  )
}
