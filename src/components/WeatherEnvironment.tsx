import React, { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, Wind, Thermometer, Droplets, Eye, AlertTriangle, Leaf, Umbrella, Sunrise, Sunset } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface WeatherData {
  time: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  uvIndex: number;
}

interface AirQualityData {
  time: string;
  aqi: number;
  pm25: number;
  pm10: number;
  co2: number;
  ozone: number;
}

interface EnvironmentalAlert {
  id: number;
  type: 'weather' | 'air' | 'water' | 'general';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  timestamp: string;
  isActive: boolean;
}

const weatherData: WeatherData[] = [
  { time: '00:00', temperature: 18, humidity: 65, windSpeed: 8, precipitation: 0, uvIndex: 0 },
  { time: '04:00', temperature: 16, humidity: 70, windSpeed: 6, precipitation: 0, uvIndex: 0 },
  { time: '08:00', temperature: 22, humidity: 60, windSpeed: 10, precipitation: 0, uvIndex: 3 },
  { time: '12:00', temperature: 28, humidity: 45, windSpeed: 15, precipitation: 0, uvIndex: 8 },
  { time: '16:00', temperature: 26, humidity: 50, windSpeed: 12, precipitation: 0, uvIndex: 6 },
  { time: '20:00', temperature: 20, humidity: 75, windSpeed: 8, precipitation: 0, uvIndex: 1 },
  { time: '24:00', temperature: 18, humidity: 80, windSpeed: 5, precipitation: 0, uvIndex: 0 }
];

const airQualityData: AirQualityData[] = [
  { time: '00:00', aqi: 45, pm25: 12, pm10: 25, co2: 420, ozone: 35 },
  { time: '04:00', aqi: 42, pm25: 10, pm10: 22, co2: 415, ozone: 32 },
  { time: '08:00', aqi: 55, pm25: 15, pm10: 30, co2: 450, ozone: 45 },
  { time: '12:00', aqi: 68, pm25: 20, pm10: 38, co2: 480, ozone: 55 },
  { time: '16:00', aqi: 62, pm25: 18, pm10: 35, co2: 470, ozone: 50 },
  { time: '20:00', aqi: 48, pm25: 13, pm10: 28, co2: 430, ozone: 38 },
  { time: '24:00', aqi: 45, pm25: 12, pm10: 25, co2: 420, ozone: 35 }
];

const environmentalAlerts: EnvironmentalAlert[] = [
  {
    id: 1,
    type: 'weather',
    severity: 'medium',
    title: 'High UV Index Warning',
    description: 'UV index reaching 8+ between 11:00 AM - 3:00 PM. Limit outdoor activities.',
    timestamp: '2 hours ago',
    isActive: true
  },
  {
    id: 2,
    type: 'air',
    severity: 'low',
    title: 'Moderate Air Quality',
    description: 'Air quality index at 68. Sensitive groups should reduce outdoor activities.',
    timestamp: '1 hour ago',
    isActive: true
  },
  {
    id: 3,
    type: 'water',
    severity: 'high',
    title: 'Water Conservation Alert',
    description: 'Water levels below normal. Implement water-saving measures immediately.',
    timestamp: '30 minutes ago',
    isActive: true
  }
];

export default function WeatherEnvironment() {
  const [currentWeather, setCurrentWeather] = useState(weatherData[4]); // 16:00
  const [currentAirQuality, setCurrentAirQuality] = useState(airQualityData[4]);
  const [selectedTimeframe, setSelectedTimeframe] = useState<'24h' | '7d' | '30d'>('24h');

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time weather updates
      const randomIndex = Math.floor(Math.random() * weatherData.length);
      setCurrentWeather(weatherData[randomIndex]);
      setCurrentAirQuality(airQualityData[randomIndex]);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const getWeatherIcon = (temperature: number, time: string) => {
    const hour = parseInt(time.split(':')[0]);
    if (hour >= 6 && hour <= 18) {
      return temperature > 25 ? <Sun className="h-8 w-8 text-yellow-500" /> : <Cloud className="h-8 w-8 text-gray-400" />;
    } else {
      return <Cloud className="h-8 w-8 text-gray-600" />;
    }
  };

  const getAQIColor = (aqi: number) => {
    if (aqi <= 50) return 'text-green-600 bg-green-100';
    if (aqi <= 100) return 'text-yellow-600 bg-yellow-100';
    if (aqi <= 150) return 'text-orange-600 bg-orange-100';
    if (aqi <= 200) return 'text-red-600 bg-red-100';
    return 'text-purple-600 bg-purple-100';
  };

  const getAQILevel = (aqi: number) => {
    if (aqi <= 50) return 'Good';
    if (aqi <= 100) return 'Moderate';
    if (aqi <= 150) return 'Unhealthy for Sensitive Groups';
    if (aqi <= 200) return 'Unhealthy';
    return 'Very Unhealthy';
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      case 'high': return 'bg-orange-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="glass rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="glass-strong p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold flex items-center space-x-3 text-white">
              <Cloud className="h-8 w-8 animate-pulse text-primary" />
              <span>Weather & Environment</span>
            </h3>
            <p className="text-main mt-1">Real-time weather data and environmental monitoring</p>
          </div>
          <div className="hidden sm:flex items-center space-x-3">
            <div className="glass-dark rounded-full px-4 py-2">
              <span className="text-sm font-medium text-main">Live Updates</span>
            </div>
            <div className="btn-cta rounded-full px-4 py-2">
              <span className="text-sm font-medium text-white">Green City</span>
            </div>
          </div>
        </div>
      </div>

      {/* Current Weather Overview */}
      <div className="p-6 border-b border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Temperature */}
          <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-xl border border-red-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-red-900">Temperature</h4>
              <Thermometer className="h-6 w-6 text-red-600" />
            </div>
            <div className="text-3xl font-bold text-red-900 mb-2">
              {currentWeather.temperature}°C
            </div>
            <div className="text-sm text-red-700">
              Feels like {currentWeather.temperature + 2}°C
            </div>
          </div>

          {/* Humidity */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-blue-900">Humidity</h4>
              <Droplets className="h-6 w-6 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-blue-900 mb-2">
              {currentWeather.humidity}%
            </div>
            <div className="text-sm text-blue-700">
              {currentWeather.humidity > 70 ? 'High' : currentWeather.humidity > 40 ? 'Moderate' : 'Low'}
            </div>
          </div>

          {/* Wind Speed */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl border border-green-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-green-900">Wind Speed</h4>
              <Wind className="h-6 w-6 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-green-900 mb-2">
              {currentWeather.windSpeed} km/h
            </div>
            <div className="text-sm text-green-700">
              {currentWeather.windSpeed > 20 ? 'Strong' : currentWeather.windSpeed > 10 ? 'Moderate' : 'Light'}
            </div>
          </div>

          {/* UV Index */}
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl border border-purple-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-purple-900">UV Index</h4>
              <Sun className="h-6 w-6 text-purple-600" />
            </div>
            <div className="text-3xl font-bold text-purple-900 mb-2">
              {currentWeather.uvIndex}
            </div>
            <div className="text-sm text-purple-700">
              {currentWeather.uvIndex > 7 ? 'Very High' : currentWeather.uvIndex > 5 ? 'High' : 'Moderate'}
            </div>
          </div>
        </div>
      </div>

      {/* Air Quality Section */}
      <div className="p-6 border-b border-gray-100">
        <h4 className="text-xl font-semibold text-gray-800 mb-6">Air Quality Monitoring</h4>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Current Air Quality */}
          <div>
            <h5 className="text-lg font-medium text-gray-700 mb-4">Current Air Quality Index</h5>
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`px-4 py-2 rounded-full text-lg font-bold ${getAQIColor(currentAirQuality.aqi)}`}>
                  AQI {currentAirQuality.aqi}
                </div>
                <Eye className="h-8 w-8 text-gray-400" />
              </div>
              <p className="text-gray-700 mb-4">{getAQILevel(currentAirQuality.aqi)}</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">PM2.5:</span>
                  <span className="ml-2 font-medium">{currentAirQuality.pm25} μg/m³</span>
                </div>
                <div>
                  <span className="text-gray-500">PM10:</span>
                  <span className="ml-2 font-medium">{currentAirQuality.pm10} μg/m³</span>
                </div>
                <div>
                  <span className="text-gray-500">CO₂:</span>
                  <span className="ml-2 font-medium">{currentAirQuality.co2} ppm</span>
                </div>
                <div>
                  <span className="text-gray-500">Ozone:</span>
                  <span className="ml-2 font-medium">{currentAirQuality.ozone} ppb</span>
                </div>
              </div>
            </div>
          </div>

          {/* Air Quality Trend */}
          <div>
            <h5 className="text-lg font-medium text-gray-700 mb-4">24-Hour Air Quality Trend</h5>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={airQualityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="aqi" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Weather Charts */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-xl font-semibold text-gray-800">Weather Analytics</h4>
          <div className="flex space-x-2">
            {(['24h', '7d', '30d'] as const).map((timeframe) => (
              <button
                key={timeframe}
                onClick={() => setSelectedTimeframe(timeframe)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-all duration-300 ${
                  selectedTimeframe === timeframe
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {timeframe}
              </button>
            ))}
          </div>
        </div>
        
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weatherData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Line yAxisId="left" type="monotone" dataKey="temperature" stroke="#ef4444" strokeWidth={3} name="Temperature (°C)" />
            <Line yAxisId="right" type="monotone" dataKey="humidity" stroke="#3b82f6" strokeWidth={3} name="Humidity (%)" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Environmental Alerts */}
      <div className="p-6">
        <h4 className="text-xl font-semibold text-gray-800 mb-6">Environmental Alerts & Warnings</h4>
        <div className="space-y-4">
          {environmentalAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded-xl border-l-4 transition-all duration-300 ${
                alert.isActive ? 'bg-red-50 border-red-500' : 'bg-gray-50 border-gray-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className={`w-3 h-3 rounded-full mt-2 ${getSeverityColor(alert.severity)}`}></div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h5 className="font-semibold text-gray-900">{alert.title}</h5>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        alert.type === 'weather' ? 'bg-blue-100 text-blue-800' :
                        alert.type === 'air' ? 'bg-orange-100 text-orange-800' :
                        alert.type === 'water' ? 'bg-cyan-100 text-cyan-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {alert.type.charAt(0).toUpperCase() + alert.type.slice(1)}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{alert.description}</p>
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <span>{alert.timestamp}</span>
                      {alert.isActive && (
                        <span className="flex items-center space-x-1 text-red-600">
                          <AlertTriangle className="h-3 w-3" />
                          <span>Active</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-300">
                  <Eye className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Sunrise/Sunset Info */}
        <div className="mt-8 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-200">
          <h5 className="font-semibold text-gray-800 mb-4">Daily Sun Information</h5>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center space-x-3">
              <Sunrise className="h-6 w-6 text-yellow-600" />
              <div>
                <span className="text-sm text-gray-600">Sunrise</span>
                <div className="font-semibold text-gray-900">6:23 AM</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Sunset className="h-6 w-6 text-orange-600" />
              <div>
                <span className="text-sm text-gray-600">Sunset</span>
                <div className="font-semibold text-gray-900">7:45 PM</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
