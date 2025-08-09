import React from 'react';
import { Car, Wind, Calendar, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function MetricsGrid() {
  const { trafficData, pollutionData, cityEvents } = useData();

  const avgCongestion = Math.round(
    trafficData.reduce((sum, area) => sum + area.congestionLevel, 0) / trafficData.length
  );

  const avgPollution = Math.round(
    pollutionData.reduce((sum, area) => sum + area.aqi, 0) / pollutionData.length
  );

  const activeIncidents = trafficData.reduce((sum, area) => sum + area.incidents, 0);
  const upcomingEvents = cityEvents.length;

  const metrics = [
    {
      title: 'Traffic Congestion',
      value: `${avgCongestion}%`,
      change: '+2.1%',
      changeType: 'increase',
      icon: Car,
      gradient: avgCongestion > 70 
        ? 'from-red-500 to-red-600' 
        : avgCongestion > 50 
        ? 'from-yellow-500 to-yellow-600' 
        : 'from-green-500 to-green-600',
      bgColor: avgCongestion > 70 
        ? 'bg-red-50 border-red-200' 
        : avgCongestion > 50 
        ? 'bg-yellow-50 border-yellow-200' 
        : 'bg-green-50 border-green-200',
      textColor: avgCongestion > 70 
        ? 'text-red-700' 
        : avgCongestion > 50 
        ? 'text-yellow-700' 
        : 'text-green-700'
    },
    {
      title: 'Air Quality Index',
      value: avgPollution,
      change: '-1.2%',
      changeType: 'decrease',
      icon: Wind,
      gradient: avgPollution > 150 
        ? 'from-red-500 to-red-600' 
        : avgPollution > 100 
        ? 'from-yellow-500 to-yellow-600' 
        : 'from-green-500 to-green-600',
      bgColor: avgPollution > 150 
        ? 'bg-red-50 border-red-200' 
        : avgPollution > 100 
        ? 'bg-yellow-50 border-yellow-200' 
        : 'bg-green-50 border-green-200',
      textColor: avgPollution > 150 
        ? 'text-red-700' 
        : avgPollution > 100 
        ? 'text-yellow-700' 
        : 'text-green-700'
    },
    {
      title: 'Active Incidents',
      value: activeIncidents,
      change: activeIncidents > 5 ? '+12%' : '-8%',
      changeType: activeIncidents > 5 ? 'increase' : 'decrease',
      icon: AlertTriangle,
      gradient: activeIncidents > 5 
        ? 'from-red-500 to-red-600' 
        : 'from-green-500 to-green-600',
      bgColor: activeIncidents > 5 
        ? 'bg-red-50 border-red-200' 
        : 'bg-green-50 border-green-200',
      textColor: activeIncidents > 5 
        ? 'text-red-700' 
        : 'text-green-700'
    },
    {
      title: 'City Events',
      value: upcomingEvents,
      change: '+5.4%',
      changeType: 'increase',
      icon: Calendar,
      gradient: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50 border-blue-200',
      textColor: 'text-blue-700'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <div 
          key={index} 
          className="glass rounded-2xl p-6 hover:shadow-xl transition-all duration-500 transform hover:scale-105 group relative overflow-hidden"
        >
          {/* Animated background gradient */}
          <div className={`absolute inset-0 bg-gradient-to-br ${metric.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
          
          {/* Floating particles */}
          <div className="absolute top-2 right-2 w-2 h-2 bg-current rounded-full opacity-20 animate-ping"></div>
          <div className="absolute bottom-4 left-4 w-1 h-1 bg-current rounded-full opacity-30 animate-pulse"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${metric.gradient} shadow-lg`}>
                <metric.icon className="h-6 w-6 text-white" />
              </div>
              <div className={`flex items-center space-x-1 text-sm font-medium ${metric.changeType === 'increase' ? 'text-red-600' : 'text-green-600'}`}>
                {metric.changeType === 'increase' ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                <span>{metric.change}</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm font-medium text-main">{metric.title}</p>
              <p className="text-3xl font-bold text-primary">{metric.value}</p>
              <p className="text-xs text-muted">
                {metric.changeType === 'increase' ? 'Increased' : 'Decreased'} from last hour
              </p>
            </div>
          </div>
          
          {/* Hover effect border */}
          <div className={`absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-current/20 transition-all duration-500`}></div>
        </div>
      ))}
    </div>
  );
}