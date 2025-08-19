# Weather App

A modern, responsive weather application built with React and Tailwind CSS that provides real-time weather information, forecasts, and AI-powered weather summaries.

## Features

- **Real-time Weather Data**: Get current weather conditions for any location
- **5-Day Forecast**: View detailed weather predictions for the next 5 days
- **AI-Powered Summaries**: Receive intelligent weather insights using AI
- **Location Detection**: Automatic location detection or manual city search
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Clean UI**: Modern, intuitive interface with weather-appropriate visuals

## Tech Stack

- **Frontend**: React 18
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Icons**: Weather icons and animations
- **APIs**: 
  - Weather data service
  - Location services
  - AI service integration

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone [repository-url]
cd weatherapp
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
weatherapp/
├── src/
│   ├── components/          # React components
│   │   ├── AISummary.jsx   # AI-powered weather summary
│   │   ├── Forecast.jsx    # 5-day weather forecast
│   │   ├── LoadingSpinner.jsx # Loading indicator
│   │   ├── SearchBar.jsx   # Location search component
│   │   └── WeatherCard.jsx # Current weather display
│   ├── services/           # API service modules
│   │   ├── aiService.js    # AI summary service
│   │   ├── locationService.js # Location detection
│   │   └── weatherService.js # Weather data API
│   ├── App.jsx            # Main application component
│   └── index.css          # Global styles
├── index.html             # Entry HTML file
├── package.json           # Dependencies and scripts
├── tailwind.config.js     # Tailwind CSS configuration
└── postcss.config.js      # PostCSS configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Configuration

The app uses multiple services for weather data and AI summaries. You'll need to configure your API keys:

1. Create a `.env` file in the root directory
2. Add your API keys:
```
VITE_WEATHER_API_KEY=your_weather_api_key
VITE_AI_API_KEY=your_ai_service_key
```

## Components Overview

### WeatherCard
Displays current weather conditions including temperature, humidity, wind speed, and weather description.

### Forecast
Shows a 5-day weather forecast with daily high/low temperatures and weather conditions.

### SearchBar
Allows users to search for weather information by city name with autocomplete functionality.

### AISummary
Provides AI-generated weather summaries and recommendations based on current conditions.

### LoadingSpinner
Displays a loading animation while fetching weather data.

## Styling

The app uses Tailwind CSS for styling with a modern, clean design:
- Responsive grid layouts
- Weather-appropriate color schemes
- Smooth transitions and animations
- Mobile-first responsive design

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Weather data provided by [Weather API Service]
- AI summaries powered by [AI Service]
- Icons from [Weather Icons Library]

## Author
- Nevu Wuaze Development IA
- Pablo López
