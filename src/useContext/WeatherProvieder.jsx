import React, { createContext, useState, useEffect } from "react";

export const WeatherContext = createContext();

export default function WeatherProvieder({ children }) {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [recentSearches, setRecentSearches] = useState(() => {
    
    const saved = localStorage.getItem("recentSearches");
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("london");


  useEffect(() => {
    localStorage.setItem("recentSearches", JSON.stringify(recentSearches));
  }, [recentSearches]);

  const onSearchSelect = (city) => {
    setQuery(city);
  };

  const onClearAll = () => {
    setCurrentWeather(null);
    setRecentSearches([]);
    localStorage.removeItem("recentSearches"); 
  };

  const addToRecentSearches = (city) => {
    setRecentSearches((prev) => {
      const filtered = prev.filter(
        (search) => search.toLowerCase() !== city.toLowerCase()
      );
      return [city, ...filtered].slice(0, 5);
    });
  };

  const onClearSearch = (city) => {
    const filtered = recentSearches.filter((search) => city !== search);
    setRecentSearches(filtered);
    localStorage.setItem("recentSearches", JSON.stringify(filtered)); 
  };

  const handleSearch = (city) => {
   
    addToRecentSearches(city);
  };

  return (
    <WeatherContext.Provider
      value={{
        currentWeather,
        forecast,
        recentSearches,
        loading,
        error,
        setError,
        handleSearch,
        setQuery,
        query,
        setLoading,
        onClearAll,
        onClearSearch,
        onSearchSelect,
        setRecentSearches,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
}
