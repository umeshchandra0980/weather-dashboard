import React from 'react'
import { useContext } from 'react'
import { WeatherContext } from '../useContext/WeatherProvieder'
import { Clock, X } from 'lucide-react'
export default function RecentSearches() {
    const {query,recentSearches,onClearAll,onSearchSelect, onClearSearch} = useContext(WeatherContext)
    console.log(recentSearches)
    if (recentSearches.length === 0) return null;
  return (

    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200 mb-8">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center space-x-2">
        <Clock className="w-5 h-5 text-gray-600" />
        <h3 className="text-lg font-semibold text-gray-800">Recent Searches</h3>
      </div>
      <button
        onClick={onClearAll}
        className="text-sm text-gray-500 hover:text-red-500 transition-colors duration-200"
      >
        Clear All
      </button>
    </div>

    <div className="flex flex-wrap gap-2">
      {recentSearches.map((city) => (
        <div
          key={city}
          className="flex items-center bg-gray-100 hover:bg-blue-50 rounded-full px-4 py-2 
                   transition-colors duration-200 group"
        >
          <button
            onClick={() => onSearchSelect(city)}
            className="text-gray-700 hover:text-blue-600 transition-colors duration-200 mr-2"
          >
            {city}
          </button>
          <button
            onClick={() => onClearSearch(city)}
            className="text-gray-400 hover:text-red-500 transition-colors duration-200 opacity-0 
                     group-hover:opacity-100 ml-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  </div>
  )
}
