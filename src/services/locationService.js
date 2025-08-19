// Servicio de geolocalización
export const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    // Para demostración, retornamos Bogotá
    resolve({ city: 'Bogotá', country: 'CO' });

    // En producción, descomenta estas líneas:
    // if (navigator.geolocation) {
    //   navigator.geolocation.getCurrentPosition(
    //     async (position) => {
    //       try {
    //         const { latitude, longitude } = position.coords;
    //         const response = await fetch(
    //           `https://api.openweathermap.org/geo/1.0/reverse?lat=${latitude}&lon=${longitude}&limit=1&appid=YOUR_API_KEY`
    //         );
    //         const data = await response.json();
    //         if (data && data.length > 0) {
    //           resolve({ city: data[0].name, country: data[0].country });
    //         } else {
    //           reject(new Error('No se pudo determinar la ciudad'));
    //         }
    //       } catch (error) {
    //         reject(error);
    //       }
    //     },
    //     (error) => {
    //       reject(error);
    //     }
    //   );
    // } else {
    //   reject(new Error('Geolocalización no soportada'));
    // }
  });
};

// Lista de ciudades populares para búsqueda rápida
export const popularCities = [
  'Bogotá',
  'Medellín',
  'Cali',
  'Barranquilla',
  'Cartagena',
  'Madrid',
  'Barcelona',
  'Buenos Aires',
  'Santiago',
  'Lima',
  'Ciudad de México',
  'Miami',
  'Nueva York',
  'Londres',
  'París'
];
