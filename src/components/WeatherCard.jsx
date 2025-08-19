import React from 'react';
import { motion } from 'framer-motion';
import { getWeatherIcon } from '../services/weatherService';
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Eye, 
  Gauge,
  MapPin,
  Clock
} from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const WeatherCard = ({ data, city }) => {
  const { main, weather, wind, visibility, sys } = data;
  const weatherIcon = getWeatherIcon(weather[0].icon);

  const getTime = (timestamp) => {
    return format(new Date(timestamp * 1000), 'HH:mm', { locale: es });
  };

  const getDate = () => {
    return format(new Date(), 'EEEE, d MMMM yyyy', { locale: es });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-effect rounded-3xl p-8 text-white"
    >
      <div className="flex flex-col lg:flex-row items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <MapPin size={20} className="text-white/70" />
            <h2 className="text-3xl font-bold">{city}, {sys.country}</h2>
          </div>
          <p className="text-white/70 mb-4">{getDate()}</p>
          
          <div className="flex items-center gap-4 mb-6">
            <img 
              src={weatherIcon} 
              alt={weather[0].description}
              className="w-24 h-24"
            />
            <div>
              <h3 className="text-6xl font-bold">{Math.round(main.temp)}°</h3>
              <p className="text-xl text-white/80 capitalize">{weather[0].description}</p>
            </div>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-2 gap-4">
          <div className="glass-effect rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Thermometer size={16} className="text-white/70" />
              <span className="text-sm text-white/70">Sensación</span>
            </div>
            <p className="text-2xl font-semibold">{Math.round(main.feels_like)}°</p>
          </div>

          <div className="glass-effect rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Droplets size={16} className="text-white/70" />
              <span className="text-sm text-white/70">Humedad</span>
            </div>
            <p className="text-2xl font-semibold">{main.humidity}%</p>
          </div>

          <div className="glass-effect rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Wind size={16} className="text-white/70" />
              <span className="text-sm text-white/70">Viento</span>
            </div>
            <p className="text-2xl font-semibold">{wind.speed} m/s</p>
          </div>

          <div className="glass-effect rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Eye size={16} className="text-white/70" />
              <span className="text-sm text-white/70">Visibilidad</span>
            </div>
            <p className="text-2xl font-semibold">{visibility / 1000} km</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-effect rounded-xl p-4 text-center">
          <Gauge size={20} className="mx-auto mb-2 text-white/70" />
          <p className="text-sm text-white/70">Presión</p>
          <p className="text-lg font-semibold">{main.pressure} hPa</p>
        </div>

        <div className="glass-effect rounded-xl p-4 text-center">
          <Clock size={20} className="mx-auto mb-2 text-white/70" />
          <p className="text-sm text-white/70">Amanecer</p>
          <p className="text-lg font-semibold">{getTime(sys.sunrise)}</p>
        </div>

        <div className="glass-effect rounded-xl p-4 text-center">
          <Clock size={20} className="mx-auto mb-2 text-white/70" />
          <p className="text-sm text-white/70">Atardecer</p>
          <p className="text-lg font-semibold">{getTime(sys.sunset)}</p>
        </div>

        <div className="glass-effect rounded-xl p-4 text-center">
          <Thermometer size={20} className="mx-auto mb-2 text-white/70" />
          <p className="text-sm text-white/70">Máx/Min</p>
          <p className="text-lg font-semibold">{Math.round(main.temp_max)}°/{Math.round(main.temp_min)}°</p>
        </div>
      </div>
    </motion.div>
  );
};

export default WeatherCard;
