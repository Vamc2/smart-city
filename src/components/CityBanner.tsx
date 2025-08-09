import React from 'react';
import { MapPin, Users, Clock, Globe, TrendingUp, Activity } from 'lucide-react';

interface City {
  id: string;
  name: string;
  state: string;
  population: string;
  timezone: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

interface CityBannerProps {
  city: City;
}

export default function CityBanner({ city }: CityBannerProps) {
  return (
    <div className="glass-strong">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between space-y-4 lg:space-y-0">
          {/* City Info */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="glass p-3 rounded-full">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{city.name}</h2>
                <p className="text-secondary font-medium">{city.state}, India</p>
              </div>
            </div>
          </div>

          {/* City Stats */}
          <div className="flex flex-wrap items-center space-x-6 text-sm">
            <div className="flex items-center space-x-2 text-main">
              <Users className="h-4 w-4" />
              <span className="font-medium">{city.population} Population</span>
            </div>
            <div className="flex items-center space-x-2 text-main">
              <Clock className="h-4 w-4" />
              <span className="font-medium">{city.timezone}</span>
            </div>
            <div className="flex items-center space-x-2 text-main">
              <Globe className="h-4 w-4" />
              <span className="font-medium">
                {city.coordinates.lat.toFixed(4)}°N, {city.coordinates.lng.toFixed(4)}°E
              </span>
            </div>
          </div>

          {/* Live Status */}
          <div className="btn-cta flex items-center space-x-3 px-4 py-2 rounded-full">
            <div className="status-online"></div>
            <span className="text-white font-medium text-sm">Live Data</span>
            <Activity className="h-4 w-4 text-white" />
          </div>
        </div>

        {/* Quick Stats Row */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass p-4 rounded-lg hover-lift">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              <span className="text-sm text-main">Traffic Flow</span>
            </div>
            <div className="text-lg font-bold text-white mt-1">Optimal</div>
          </div>
          
          <div className="glass p-4 rounded-lg hover-lift">
            <div className="flex items-center space-x-2">
              <Activity className="h-4 w-4" style={{color: '#00C853'}} />
              <span className="text-sm text-main">Air Quality</span>
            </div>
            <div className="text-lg font-bold text-white mt-1">Good</div>
          </div>
          
          <div className="glass p-4 rounded-lg hover-lift">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-secondary" />
              <span className="text-sm text-main">Active Events</span>
            </div>
            <div className="text-lg font-bold text-white mt-1">12</div>
          </div>
          
          <div className="glass p-4 rounded-lg hover-lift">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4" style={{color: '#FFD54F'}} />
              <span className="text-sm text-main">Last Updated</span>
            </div>
            <div className="text-lg font-bold text-white mt-1">2 min ago</div>
          </div>
        </div>
      </div>
    </div>
  );
}
