import React from 'react';
import { MapPin, Navigation, Zap, AlertTriangle, Activity, Building, Home, Factory } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function CityMap() {
  const { trafficData, pollutionData, cityEvents } = useData();

  const mapAreas = [
    { name: 'Downtown', x: 45, y: 30, type: 'business', icon: Building },
    { name: 'Business District', x: 65, y: 20, type: 'business', icon: Building },
    { name: 'Residential North', x: 25, y: 15, type: 'residential', icon: Home },
    { name: 'Industrial Zone', x: 80, y: 70, type: 'industrial', icon: Factory }
  ];

  const getAreaStatus = (areaName: string) => {
    const traffic = trafficData.find(t => t.area === areaName);
    const pollution = pollutionData.find(p => p.area === areaName);
    
    if (traffic && traffic.congestionLevel > 70) return 'high-traffic';
    if (pollution && pollution.aqi > 150) return 'high-pollution';
    if (traffic && traffic.incidents > 0) return 'incident';
    return 'normal';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'high-traffic':
        return 'bg-red-500 border-red-600 shadow-red-500/50';
      case 'high-pollution':
        return 'bg-orange-500 border-orange-600 shadow-orange-500/50';
      case 'incident':
        return 'bg-yellow-500 border-yellow-600 shadow-yellow-500/50';
      default:
        return 'bg-green-500 border-green-600 shadow-green-500/50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'high-traffic':
        return AlertTriangle;
      case 'high-pollution':
        return Zap;
      case 'incident':
        return AlertTriangle;
      default:
        return MapPin;
    }
  };

  const getAreaIcon = (type: string) => {
    switch (type) {
      case 'business':
        return Building;
      case 'residential':
        return Home;
      case 'industrial':
        return Factory;
      default:
        return MapPin;
    }
  };

  return (
    <div className="bg-gradient-to-br from-white to-indigo-50 rounded-2xl shadow-xl border-2 border-indigo-100 p-6 hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02]">
      {/* Header with animated icon */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-500/20 rounded-xl blur-sm animate-pulse"></div>
            <div className="relative bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl p-2 shadow-lg">
              <Navigation className="h-6 w-6 text-white" />
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">City Overview</h3>
            <p className="text-sm text-gray-600">Real-time area monitoring</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 bg-indigo-50 rounded-lg px-3 py-1 border border-indigo-200">
          <Activity className="h-4 w-4 text-indigo-600 animate-pulse" />
          <span className="text-sm font-medium text-indigo-700">Live</span>
        </div>
      </div>

      <div className="relative bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-xl h-80 overflow-hidden border border-indigo-200 shadow-inner">
        {/* Animated background grid */}
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-12 grid-rows-8 h-full w-full">
            {Array.from({ length: 96 }, (_, i) => (
              <div key={i} className="border border-indigo-300/30" />
            ))}
          </div>
        </div>

        {/* Enhanced roads with gradients */}
        <div className="absolute inset-0">
          <div className="absolute left-0 top-1/2 w-full h-1 bg-gradient-to-r from-transparent via-gray-400 to-transparent opacity-60" />
          <div className="absolute left-1/2 top-0 w-1 h-full bg-gradient-to-b from-transparent via-gray-400 to-transparent opacity-60" />
          <div className="absolute left-1/4 top-0 w-1 h-3/4 bg-gradient-to-b from-transparent via-gray-400 to-transparent opacity-40" />
          <div className="absolute left-3/4 top-1/4 w-1 h-3/4 bg-gradient-to-b from-transparent via-gray-400 to-transparent opacity-40" />
        </div>

        {/* Area markers with enhanced animations */}
        {mapAreas.map((area, index) => {
          const status = getAreaStatus(area.name);
          const StatusIcon = getStatusIcon(status);
          const AreaIcon = getAreaIcon(area.type);
          
          return (
            <div
              key={index}
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${area.x}%`, top: `${area.y}%` }}
            >
              <div className="relative group">
                {/* Main marker */}
                <div className={`w-6 h-6 rounded-full border-2 ${getStatusColor(status)} animate-pulse shadow-lg flex items-center justify-center`}>
                  <AreaIcon className="h-3 w-3 text-white" />
                </div>
                
                {/* Pulsing ring */}
                <div className={`absolute top-0 left-0 w-6 h-6 rounded-full ${getStatusColor(status)} opacity-30 animate-ping`} />
                
                {/* Status indicator */}
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full border-2 border-gray-200 flex items-center justify-center">
                  <StatusIcon className="h-2 w-2 text-gray-600" />
                </div>
                
                {/* Enhanced tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 px-4 py-3 bg-gray-900 text-white text-sm rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap z-10 shadow-2xl border border-gray-700">
                  <div className="font-bold text-white mb-1">{area.name}</div>
                  <div className="text-gray-300 text-xs mb-2">
                    {status === 'high-traffic' && '🚗 High Traffic Congestion'}
                    {status === 'high-pollution' && '🌫️ Poor Air Quality'}
                    {status === 'incident' && '⚠️ Active Incident'}
                    {status === 'normal' && '✅ Normal Operations'}
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <span className="text-blue-300">Type:</span>
                    <span className="capitalize">{area.type}</span>
                  </div>
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900" />
                </div>
              </div>
            </div>
          );
        })}

        {/* Enhanced event indicators */}
        {cityEvents.slice(0, 3).map((event, index) => (
          <div
            key={event.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ 
              left: `${20 + index * 25}%`, 
              top: `${60 + index * 10}%` 
            }}
          >
            <div className="relative group">
              <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-bounce shadow-lg border-2 border-white" />
              
              {/* Enhanced event tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 px-3 py-2 bg-gradient-to-r from-blue-900 to-purple-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap z-10 shadow-2xl border border-blue-700">
                <div className="font-bold text-white mb-1">{event.title}</div>
                <div className="text-blue-200 text-xs">{event.location}</div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-3 border-r-3 border-t-3 border-transparent border-t-blue-900" />
              </div>
            </div>
          </div>
        ))}

        {/* Floating particles for ambiance */}
        <div className="absolute top-4 left-4 w-2 h-2 bg-indigo-400 rounded-full opacity-30 animate-ping"></div>
        <div className="absolute top-8 right-8 w-1 h-1 bg-blue-400 rounded-full opacity-40 animate-pulse"></div>
        <div className="absolute bottom-6 left-1/4 w-1.5 h-1.5 bg-purple-400 rounded-full opacity-30 animate-bounce"></div>
      </div>

      {/* Enhanced legend */}
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Area Status</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full shadow-sm" />
              <span className="text-xs text-gray-600">Normal</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full shadow-sm" />
              <span className="text-xs text-gray-600">Incident</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full shadow-sm" />
              <span className="text-xs text-gray-600">High Traffic</span>
            </div>
          </div>
        </div>
        
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Area Types</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full shadow-sm" />
              <span className="text-xs text-gray-600">Business</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full shadow-sm" />
              <span className="text-xs text-gray-600">Residential</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full shadow-sm" />
              <span className="text-xs text-gray-600">Industrial</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}