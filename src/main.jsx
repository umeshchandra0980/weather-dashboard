import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import WeatherProvieder from './useContext/WeatherProvieder.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <WeatherProvieder>
    <App />
  </WeatherProvieder>
  </StrictMode>
)
