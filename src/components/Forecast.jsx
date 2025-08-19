import React from 'react';
import { motion } from 'framer-motion';
import { getWeatherIcon } from '../services/weatherService';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const Forecast = ({ data }) => {
  if (!data || !data.list) return null;

  const dailyForecasts = data.list.slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-effect rounded-3xl p-6 text-white"
    >
      <h3 className="text-2xl font-bold mb-6">Pronóstico de 5 días</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {dailyForecasts.map((forecast, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="glass-effect rounded-xl p-4 text-center hover:bg-white/20 transition-colors"
          >
            <p className="text-sm font-medium mb-2">
              {format(new Date(forecast.dt * 1000), 'EEE', { locale: es })}
            </p>
            <img 
              src={getWeatherIcon(forecast.weather[0].icon)} 
              alt={forecast.weather[0].description}
              className="w-16 h-16 mx-auto"
            />
            <p className="text-lg font-bold mt-2">{Math.round(forecast.main.temp)}°</p>
            <p className="text-xs text-white/70 capitalize">{forecast.weather[0].description}</p>
            <div className="mt-2 text-xs text-white/60">
              <p>Viento: {forecast.wind.speed} m/s</p>
              <p>Humedad: {forecast.main.humidity}%</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Forecast;
