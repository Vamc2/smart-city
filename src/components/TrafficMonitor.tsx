import React from 'react';
import { Car, Clock, AlertCircle, TrendingUp, TrendingDown, MapPin } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function TrafficMonitor() {
  const { trafficData } = useData();

  const getCongestionColor = (level: number) => {
    if (level >= 70) return 'text-red-600 bg-red-50 border-red-200';
    if (level >= 50) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-green-600 bg-green-50 border-green-200';
  };

  const getCongestionGradient = (level: number) => {
    if (level >= 70) return 'from-red-500 to-red-600';
    if (level >= 50) return 'from-yellow-500 to-yellow-600';
    return 'from-green-500 to-green-600';
  };

  return (
    <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-xl border-2 border-blue-100 p-6 hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02]">
      {/* Header with animated icon */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500/20 rounded-xl blur-sm animate-pulse"></div>
          <div className="relative bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-2 shadow-lg">
            <Car className="h-6 w-6 text-white" />
          </div>
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">Traffic Monitor</h3>
          <p className="text-sm text-gray-600">Real-time congestion analysis</p>
        </div>
      </div>

      <div className="space-y-4">
        {trafficData.map((area, index) => (
          <div 
            key={index} 
            className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 hover:bg-white hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] group relative overflow-hidden"
          >
            {/* Animated background */}
            <div className={`absolute inset-0 bg-gradient-to-r ${getCongestionGradient(area.congestionLevel)} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
            
            {/* Floating elements */}
            <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-blue-400 rounded-full opacity-30 animate-ping"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-blue-500" />
                  <h4 className="font-semibold text-gray-900">{area.area}</h4>
                </div>
                <span className={`px-3 py-1 text-xs font-bold rounded-full border-2 ${getCongestionColor(area.congestionLevel)} shadow-sm`}>
                  {area.congestionLevel}% congestion
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-2">
                  <Clock className="h-4 w-4 text-blue-500" />
                  <span className="text-gray-700 font-medium">{area.averageSpeed} mph</span>
                </div>
                
                {area.incidents > 0 ? (
                  <div className="flex items-center space-x-2 bg-red-50 rounded-lg p-2 border border-red-200">
                    <AlertCircle className="h-4 w-4 text-red-500 animate-pulse" />
                    <span className="text-red-700 font-medium">{area.incidents} incident{area.incidents > 1 ? 's' : ''}</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2 bg-green-50 rounded-lg p-2 border border-green-200">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-green-700 font-medium">Clear</span>
                  </div>
                )}
              </div>

              {/* Enhanced progress bar */}
              <div className="relative">
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div 
                    className={`h-3 rounded-full transition-all duration-700 ease-out bg-gradient-to-r ${getCongestionGradient(area.congestionLevel)} shadow-sm relative overflow-hidden`}
                    style={{ width: `${area.congestionLevel}%` }}
                  >
                    {/* Animated shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                  </div>
                </div>
                
                {/* Congestion level indicator */}
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Low</span>
                  <span>Medium</span>
                  <span>High</span>
                </div>
              </div>

              {/* Speed trend indicator */}
              <div className="flex items-center justify-between mt-3 text-xs">
                <span className="text-gray-600">Speed trend:</span>
                <div className="flex items-center space-x-1">
                  {area.averageSpeed > 35 ? (
                    <>
                      <TrendingUp className="h-3 w-3 text-green-500" />
                      <span className="text-green-600 font-medium">Good</span>
                    </>
                  ) : (
                    <>
                      <TrendingDown className="h-3 w-3 text-red-500" />
                      <span className="text-red-600 font-medium">Slow</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}