import axios from 'axios';
import toast from 'react-hot-toast';

const API_KEY = 'demo_key'; // En producción, usa una API key real
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Datos de ejemplo para demostración
const demoWeatherData = {
  coord: { lon: -74.0817, lat: 4.6097 },
  weather: [{ id: 800, main: "Clear", description: "cielo despejado", icon: "01d" }],
  main: {
    temp: 22.5,
    feels_like: 22.8,
    temp_min: 20,
    temp_max: 25,
    pressure: 1013,
    humidity: 65
  },
  wind: { speed: 3.5, deg: 180 },
  clouds: { all: 0 },
  dt: Date.now() / 1000,
  sys: { country: "CO", sunrise: Date.now() / 1000 - 3600, sunset: Date.now() / 1000 + 3600 },
  timezone: -18000,
  id: 3688689,
  name: "Bogotá"
};

const demoForecastData = {
  list: [
    {
      dt: Date.now() / 1000 + 86400,
      main: { temp: 23, feels_like: 23.5, humidity: 60 },
      weather: [{ main: "Clear", description: "cielo despejado", icon: "01d" }],
      wind: { speed: 3 }
    },
    {
      dt: Date.now() / 1000 + 172800,
      main: { temp: 21, feels_like: 21.5, humidity: 70 },
      weather: [{ main: "Clouds", description: "nubes dispersas", icon: "02d" }],
      wind: { speed: 4 }
    },
    {
      dt: Date.now() / 1000 + 259200,
      main: { temp: 20, feels_like: 20.5, humidity: 75 },
      weather: [{ main: "Rain", description: "lluvia ligera", icon: "10d" }],
      wind: { speed: 5 }
    },
    {
      dt: Date.now() / 1000 + 345600,
      main: { temp: 24, feels_like: 24.5, humidity: 55 },
      weather: [{ main: "Clear", description: "cielo despejado", icon: "01d" }],
      wind: { speed: 2.5 }
    },
    {
      dt: Date.now() / 1000 + 432000,
      main: { temp: 22, feels_like: 22.5, humidity: 65 },
      weather: [{ main: "Clouds", description: "nublado", icon: "03d" }],
      wind: { speed: 3.5 }
    }
  ]
};

export const getWeatherData = async (city, type = 'weather') => {
  try {
    // Para demostración, retornamos datos de ejemplo
    if (type === 'forecast') {
      return demoForecastData;
    }
    return demoWeatherData;

    // En producción, descomenta estas líneas:
    // const response = await axios.get(`${BASE_URL}/${type}`, {
    //   params: {
    //     q: city,
    //     appid: API_KEY,
    //     units: 'metric',
    //     lang: 'es'
    //   }
    // });
    // return response.data;
  } catch (error) {
    console.error('Error fetching weather data:', error);
    toast.error('Error al obtener datos del clima');
    throw error;
  }
};

export const getWeatherIcon = (iconCode) => {
  return `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
};
