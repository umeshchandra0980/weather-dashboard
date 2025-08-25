import React from 'react'
import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { useContext } from "react";

import { WeatherContext } from '../useContext/WeatherProvieder';

export default function SearchBar({onSearch,loading}) {
    const {setQuery,query ,handleSearch} = useContext(WeatherContext);

  

    const onSubmit = (e) => {
      e.preventDefault();
      if (query.trim()) {
        console.log(query)
        setQuery(query.trim())
        handleSearch(query.trim())
      }
    };
  
    const oNKeyPress = (e) => {
      if (e.key === 'Enter') {
        onSubmit(e);
        
      }
    //   console.log(e.target.value)
    };
  
    return (
      <div className="w-full max-w-2xl mx-auto mb-8">
        <form onSubmit={onSubmit} className="relative">
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={oNKeyPress}
              placeholder="Search for a city..."
              disabled={loading}
              className="w-full pl-12 pr-16 py-4 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl 
                       text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-500/30 
                       focus:border-blue-500 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed
                       shadow-lg hover:shadow-xl"
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 
                       disabled:bg-gray-400 disabled:cursor-not-allowed text-white p-3 rounded-xl 
                       transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
)}
