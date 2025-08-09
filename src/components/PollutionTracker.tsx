import React from 'react';
import { Wind, Thermometer, Droplets, MapPin, AlertTriangle, CheckCircle } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function PollutionTracker() {
  const { pollutionData } = useData();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'moderate':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'unhealthy':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'hazardous':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusGradient = (status: string) => {
    switch (status) {
      case 'good':
        return 'from-green-500 to-green-600';
      case 'moderate':
        return 'from-yellow-500 to-yellow-600';
      case 'unhealthy':
        return 'from-orange-500 to-orange-600';
      case 'hazardous':
        return 'from-red-500 to-red-600';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'good':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'moderate':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'unhealthy':
        return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case 'hazardous':
        return <AlertTriangle className="h-4 w-4 text-red-500 animate-pulse" />;
      default:
        return <Wind className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="bg-gradient-to-br from-white to-green-50 rounded-2xl shadow-xl border-2 border-green-100 p-6 hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02]">
      {/* Header with animated icon */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="relative">
          <div className="absolute inset-0 bg-green-500/20 rounded-xl blur-sm animate-pulse"></div>
          <div className="relative bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-2 shadow-lg">
            <Wind className="h-6 w-6 text-white" />
          </div>
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">Air Quality Monitor</h3>
          <p className="text-sm text-gray-600">Environmental health tracking</p>
        </div>
      </div>

      <div className="space-y-4">
        {pollutionData.map((area, index) => (
          <div 
            key={index} 
            className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 hover:bg-white hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] group relative overflow-hidden"
          >
            {/* Animated background */}
            <div className={`absolute inset-0 bg-gradient-to-r ${getStatusGradient(area.status)} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
            
            {/* Floating elements */}
            <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-green-400 rounded-full opacity-30 animate-ping"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-green-500" />
                  <h4 className="font-semibold text-gray-900">{area.area}</h4>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(area.status)}
                  <span className={`px-3 py-1 text-xs font-bold rounded-full border-2 ${getStatusColor(area.status)} shadow-sm`}>
                    {area.status.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 text-sm mb-4">
                <div className="flex items-center justify-between bg-blue-50 rounded-lg p-3 border border-blue-200">
                  <div className="flex items-center space-x-2">
                    <Wind className="h-4 w-4 text-blue-500" />
                    <span className="text-gray-700 font-medium">AQI</span>
                  </div>
                  <span className="font-bold text-lg text-blue-700">{area.aqi}</span>
                </div>

                <div className="flex items-center justify-between bg-purple-50 rounded-lg p-3 border border-purple-200">
                  <div className="flex items-center space-x-2">
                    <Droplets className="h-4 w-4 text-purple-500" />
                    <span className="text-gray-700 font-medium">PM2.5</span>
                  </div>
                  <span className="font-bold text-lg text-purple-700">{area.pm25} μg/m³</span>
                </div>

                <div className="flex items-center justify-between bg-orange-50 rounded-lg p-3 border border-orange-200">
                  <div className="flex items-center space-x-2">
                    <Thermometer className="h-4 w-4 text-orange-500" />
                    <span className="text-gray-700 font-medium">CO2</span>
                  </div>
                  <span className="font-bold text-lg text-orange-700">{area.co2} ppm</span>
                </div>
              </div>

              {/* Enhanced AQI progress bar */}
              <div className="relative">
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div 
                    className={`h-3 rounded-full transition-all duration-700 ease-out bg-gradient-to-r ${getStatusGradient(area.status)} shadow-sm relative overflow-hidden`}
                    style={{ width: `${Math.min((area.aqi / 200) * 100, 100)}%` }}
                  >
                    {/* Animated shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                  </div>
                </div>
                
                {/* AQI level indicator */}
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Good</span>
                  <span>Moderate</span>
                  <span>Unhealthy</span>
                  <span>Hazardous</span>
                </div>
              </div>

              {/* Health recommendation */}
              <div className="mt-3 p-2 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-600 text-center">
                  {area.status === 'good' && 'Air quality is excellent for outdoor activities'}
                  {area.status === 'moderate' && 'Sensitive individuals should consider reducing outdoor activities'}
                  {area.status === 'unhealthy' && 'Everyone should limit outdoor activities'}
                  {area.status === 'hazardous' && 'Avoid all outdoor activities - health warning'}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}