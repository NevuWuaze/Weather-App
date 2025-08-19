import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import WeatherCard from './components/WeatherCard';
import SearchBar from './components/SearchBar';
import Forecast from './components/Forecast';
import AISummary from './components/AISummary';
import LoadingSpinner from './components/LoadingSpinner';
import { getWeatherData } from './services/weatherService';
import { getAIInsights } from './services/aiService';
import { getCurrentLocation } from './services/locationService';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [aiInsights, setAiInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [city, setCity] = useState('');

  useEffect(() => {
    loadInitialWeather();
  }, []);

  const loadInitialWeather = async () => {
    try {
      setLoading(true);
      const location = await getCurrentLocation();
      const weather = await getWeatherData(location.city);
      const forecast = await getWeatherData(location.city, 'forecast');
      const insights = await getAIInsights(weather);

      setWeatherData(weather);
      setForecastData(forecast);
      setAiInsights(insights);
      setCity(location.city);
    } catch (err) {
      setError('No se pudo obtener la ubicación. Intenta buscar una ciudad.');
      setLoading(false);
    }
  };

  const handleSearch = async (searchCity) => {
    if (!searchCity) return;

    try {
      setLoading(true);
      setError(null);
      
      const weather = await getWeatherData(searchCity);
      const forecast = await getWeatherData(searchCity, 'forecast');
      const insights = await getAIInsights(weather);

      setWeatherData(weather);
      setForecastData(forecast);
      setAiInsights(insights);
      setCity(searchCity);
    } catch (err) {
      setError('Ciudad no encontrada. Intenta con otra.');
    } finally {
      setLoading(false);
    }
  };

  const getBackgroundClass = () => {
    if (!weatherData) return 'weather-gradient-sunny';
    
    const weather = weatherData.weather[0].main.toLowerCase();
    const isNight = new Date().getHours() >= 18 || new Date().getHours() <= 6;

    if (isNight) return 'weather-gradient-night';
    
    switch (weather) {
      case 'clear': return 'weather-gradient-sunny';
      case 'clouds': return 'weather-gradient-cloudy';
      case 'rain':
      case 'drizzle': return 'weather-gradient-rainy';
      case 'snow': return 'weather-gradient-snowy';
      default: return 'weather-gradient-sunny';
    }
  };

  return (
    <div className={`min-h-screen transition-all duration-1000 ${getBackgroundClass()}`}>
      <Toaster position="top-right" />
      
      <div className="container mx-auto px-4 py-8">
        <motion.header 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-bold text-white mb-2 animate-float">
            Weather AI
          </h1>
          <p className="text-white/80 text-lg">
            Tu asistente meteorológico inteligente
          </p>
        </motion.header>

        <SearchBar onSearch={handleSearch} />

        <AnimatePresence mode="wait">
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-center items-center h-64"
            >
              <LoadingSpinner />
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center text-white bg-red-500/20 glass-effect rounded-lg p-4"
            >
              <p className="text-lg">{error}</p>
            </motion.div>
          )}

          {weatherData && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <WeatherCard data={weatherData} city={city} />
              <AISummary insights={aiInsights} />
              <Forecast data={forecastData} />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-12 text-white/60"
        >
          <p className="text-sm">
            Desarrollado con ❤️ por <strong>Nevu Wuaze Development</strong> & <strong>Pablo López</strong>
          </p>
          <p className="text-xs mt-1">
            © 2024 Weather AI - Todos los derechos reservados
          </p>
        </motion.footer>
      </div>
    </div>
  );
}

export default App;
