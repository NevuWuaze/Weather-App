// Servicio de IA simulado para generar insights meteorológicos
export const getAIInsights = (weatherData) => {
  const { main, weather, wind } = weatherData;
  const temp = Math.round(main.temp);
  const humidity = main.humidity;
  const windSpeed = wind.speed;
  const weatherMain = weather[0].main.toLowerCase();

  const insights = [];

  // Análisis de temperatura
  if (temp > 30) {
    insights.push({
      type: 'warning',
      title: 'Calor intenso',
      description: 'Temperatura alta. Mantente hidratado y evita el sol directo entre 11am-4pm.',
      icon: '☀️'
    });
  } else if (temp < 10) {
    insights.push({
      type: 'info',
      title: 'Frío moderado',
      description: 'Temperatura baja. Recomendamos usar abrigo y mantenerse abrigado.',
      icon: '🧥'
    });
  }

  // Análisis de humedad
  if (humidity > 80) {
    insights.push({
      type: 'info',
      title: 'Alta humedad',
      description: 'Humedad elevada. Podría sentirse más caluroso de lo que indica la temperatura.',
      icon: '💧'
    });
  } else if (humidity < 30) {
    insights.push({
      type: 'info',
      title: 'Baja humedad',
      description: 'Ambiente seco. Mantente bien hidratado y usa protector labial.',
      icon: '🏜️'
    });
  }

  // Análisis de viento
  if (windSpeed > 10) {
    insights.push({
      type: 'warning',
      title: 'Viento fuerte',
      description: 'Velocidad del viento alta. Ten cuidado si vas a conducir o usar paraguas.',
      icon: '💨'
    });
  }

  // Análisis según condición del tiempo
  switch (weatherMain) {
    case 'clear':
      insights.push({
        type: 'success',
        title: 'Día despejado',
        description: '¡Perfecto para actividades al aire libre! No olvides el protector solar.',
        icon: '🌞'
      });
      break;
    case 'clouds':
      insights.push({
        type: 'info',
        title: 'Cielo nublado',
        description: 'Buen día para actividades al aire libre sin preocuparte por el sol.',
        icon: '☁️'
      });
      break;
    case 'rain':
      insights.push({
        type: 'warning',
        title: 'Lluvia prevista',
        description: 'No olvides tu paraguas. Mejor evitar actividades al aire libre.',
        icon: '🌧️'
      });
      break;
    case 'snow':
      insights.push({
        type: 'warning',
        title: 'Nieve',
        description: 'Conduce con precaución. Usa calzado adecuado para superficies resbaladizas.',
        icon: '❄️'
      });
      break;
    case 'thunderstorm':
      insights.push({
        type: 'danger',
        title: 'Tormenta eléctrica',
        description: 'Permanece en interiores. Evita objetos metálicos y cuerpos de agua.',
        icon: '⛈️'
      });
      break;
  }

  // Recomendaciones personalizadas
  const recommendations = generateRecommendations(temp, weatherMain, humidity);
  insights.push(...recommendations);

  return {
    summary: generateSummary(weatherData),
    insights,
    timestamp: new Date().toISOString()
  };
};

const generateRecommendations = (temp, weather, humidity) => {
  const recommendations = [];

  // Recomendaciones de actividades
  if (temp > 20 && temp < 30 && weather === 'clear') {
    recommendations.push({
      type: 'success',
      title: 'Día perfecto',
      description: 'Ideal para picnic, senderismo o deportes al aire libre.',
      icon: '🏃‍♂️'
    });
  }

  if (weather === 'rain') {
    recommendations.push({
      type: 'info',
      title: 'Actividades indoor',
      description: 'Perfecto día para museos, cine o cafeterías acogedoras.',
      icon: '🎬'
    });
  }

  // Recomendaciones de vestimenta
  if (temp < 15) {
    recommendations.push({
      type: 'info',
      title: 'Vestimenta recomendada',
      description: 'Abrigo ligero, bufanda y zapatos cerrados.',
      icon: '🧣'
    });
  } else if (temp > 25) {
    recommendations.push({
      type: 'info',
      title: 'Vestimenta recomendada',
      description: 'Ropa ligera, gafas de sol y protector solar.',
      icon: '👕'
    });
  }

  return recommendations;
};

const generateSummary = (weatherData) => {
  const { main, weather, name } = weatherData;
  const temp = Math.round(main.temp);
  const description = weather[0].description;

  return `En ${name}, actualmente hay ${description} con una temperatura de ${temp}°C. ${getFeelingDescription(temp)}`;
};

const getFeelingDescription = (temp) => {
  if (temp > 35) return 'El día está muy caluroso, busca sombra y mantente hidratado.';
  if (temp > 25) return 'Es un día cálido y agradable.';
  if (temp > 15) return 'La temperatura es templada y confortable.';
  if (temp > 5) return 'Hace fresco, un abrigo ligero sería ideal.';
  return 'Hace frío, abrígate bien antes de salir.';
};
