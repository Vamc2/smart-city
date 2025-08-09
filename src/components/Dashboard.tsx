import React from 'react';
import Header from './Header';
import MetricsGrid from './MetricsGrid';
import TrafficMonitor from './TrafficMonitor';
import PollutionTracker from './PollutionTracker';
import EventsFeed from './EventsFeed';
import CityMap from './CityMap';
import RealTimeCharts from './RealTimeCharts';
import TouristPlaces from './TouristPlaces';
import FamousFood from './FamousFood';
import EnergyConsumption from './EnergyConsumption';
import WeatherEnvironment from './WeatherEnvironment';
import { useData } from '../context/DataContext';

export default function Dashboard() {
  const { selectedCity } = useData();
  
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div id="dashboard" className="mb-8 glass-strong rounded-3xl p-8 text-center animate-fade-in-up">
          <h2 className="text-4xl font-bold text-white mb-3 drop-shadow-lg">
            Welcome to {selectedCity.name} Smart City Hub
          </h2>
          <p className="text-main max-w-3xl mx-auto text-lg">
            Monitor real-time urban metrics for {selectedCity.name}, {selectedCity.state}. Track environmental health, discover local attractions, 
            explore culinary delights, and stay informed about city events and traffic conditions.
          </p>
          <div className="mt-4 inline-flex items-center space-x-2 glass px-6 py-3 rounded-full backdrop-blur-sm">
            <span className="text-primary text-sm font-medium">📍 {selectedCity.name}, {selectedCity.state}</span>
            <span className="text-secondary text-sm">👥 {selectedCity.population}</span>
            <span className="text-secondary text-sm">🕐 {selectedCity.timezone}</span>
          </div>
        </div>

        <div className="space-y-8">
          {/* Metrics Overview */}
          <div>
            <div className="mb-4 glass-strong rounded-2xl p-6 animate-slide-in-left">
              <h3 className="text-2xl font-semibold text-primary mb-2">Key Performance Indicators</h3>
              <p className="text-main text-sm">Real-time overview of critical city metrics</p>
            </div>
            <MetricsGrid />
          </div>
          
          {/* Weather & Environment Section */}
          <div id="weather">
            <div className="mb-4 glass-strong rounded-2xl p-6 animate-slide-in-right">
              <h3 className="text-2xl font-semibold text-primary mb-2">Weather & Environmental Monitoring</h3>
              <p className="text-main text-sm">Real-time weather data, air quality, and environmental alerts</p>
            </div>
            <WeatherEnvironment />
          </div>

          {/* Energy Consumption Section */}
          <div id="energy">
            <div className="mb-4 glass-strong rounded-2xl p-6 animate-slide-in-left">
              <h3 className="text-2xl font-semibold text-primary mb-2">Energy Management & Optimization</h3>
              <p className="text-main text-sm">Monitor energy consumption and discover optimization opportunities</p>
            </div>
            <EnergyConsumption />
          </div>
          
          {/* Charts and Map Section */}
          <div>
            <div className="mb-4 glass-strong rounded-2xl p-6 animate-fade-in-up">
              <h3 className="text-2xl font-semibold text-primary mb-2">Analytics & Visualization</h3>
              <p className="text-main text-sm">Interactive charts and city overview</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <RealTimeCharts />
              <CityMap />
            </div>
          </div>

          {/* Tourist Attractions Section */}
          <div id="tourism">
            <div className="mb-4 glass-strong rounded-2xl p-6 animate-slide-in-right">
              <h3 className="text-2xl font-semibold text-primary mb-2">Tourist Attractions & Landmarks</h3>
              <p className="text-main text-sm">Discover the city's most popular destinations and cultural sites</p>
            </div>
            <TouristPlaces />
          </div>

          {/* Famous Food Section */}
          <div id="food">
            <div className="mb-4 glass-strong rounded-2xl p-6 animate-slide-in-left">
              <h3 className="text-2xl font-semibold text-primary mb-2">Culinary Delights & Restaurants</h3>
              <p className="text-main text-sm">Explore the city's famous food scene and top-rated eateries</p>
            </div>
            <FamousFood />
          </div>
          
          {/* Monitoring Section */}
          <div id="monitoring">
            <div className="mb-4 glass-strong rounded-2xl p-6 animate-fade-in-up">
              <h3 className="text-2xl font-semibold text-primary mb-2">Real-Time Monitoring</h3>
              <p className="text-main text-sm">Live tracking of traffic, pollution, and city events</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <TrafficMonitor />
              <PollutionTracker />
              <EventsFeed />
            </div>
          </div>



          {/* Footer Info */}
          <div className="mt-16 pt-8">
            <div className="glass-strong rounded-2xl p-8 text-center animate-fade-in-up">
              <div className="text-main text-sm">
                <p className="text-lg font-medium mb-2">Smart City Hub • Powered by Real-Time Data • Last updated every 5 seconds</p>
                <p className="mb-2">Comprehensive urban intelligence platform for modern cities</p>
                <p>Built with React, TypeScript, and Tailwind CSS</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}