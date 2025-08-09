import React from 'react';
import { Calendar, MapPin, Clock, AlertTriangle, Construction, Car, Users, ExternalLink, Bell } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function EventsFeed() {
  const { cityEvents } = useData();

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'traffic':
        return Car;
      case 'emergency':
        return AlertTriangle;
      case 'maintenance':
        return Construction;
      case 'event':
        return Users;
      default:
        return Calendar;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'medium':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low':
        return 'text-green-600 bg-green-50 border-green-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'traffic':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'emergency':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'maintenance':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'event':
        return 'text-purple-600 bg-purple-50 border-purple-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getTypeGradient = (type: string) => {
    switch (type) {
      case 'traffic':
        return 'from-blue-500 to-blue-600';
      case 'emergency':
        return 'from-red-500 to-red-600';
      case 'maintenance':
        return 'from-orange-500 to-orange-600';
      case 'event':
        return 'from-purple-500 to-purple-600';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <div className="bg-gradient-to-br from-white to-purple-50 rounded-2xl shadow-xl border-2 border-purple-100 p-6 hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02]">
      {/* Header with animated icon */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="relative">
          <div className="absolute inset-0 bg-purple-500/20 rounded-xl blur-sm animate-pulse"></div>
          <div className="relative bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-2 shadow-lg">
            <Calendar className="h-6 w-6 text-white" />
          </div>
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">Live Events Feed</h3>
          <p className="text-sm text-gray-600">Real-time city activity</p>
        </div>
      </div>

      <div className="space-y-4">
        {cityEvents.map((event, index) => {
          const EventIcon = getEventIcon(event.type);
          return (
            <div 
              key={event.id} 
              className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 hover:bg-white hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] group relative overflow-hidden"
            >
              {/* Animated background */}
              <div className={`absolute inset-0 bg-gradient-to-r ${getTypeGradient(event.type)} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
              
              {/* Floating elements */}
              <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-purple-400 rounded-full opacity-30 animate-ping"></div>
              
              <div className="relative z-10">
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-xl ${getTypeColor(event.type)} shadow-sm border-2`}>
                    <EventIcon className="h-4 w-4" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900 truncate group-hover:text-gray-700 transition-colors">
                        {event.title}
                      </h4>
                      <span className={`px-2 py-1 text-xs font-bold rounded-full border-2 ${getPriorityColor(event.priority)} shadow-sm`}>
                        {event.priority.toUpperCase()}
                      </span>
                    </div>
                    
                    <div className="space-y-2 text-sm text-gray-600 mb-3">
                      <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-2">
                        <MapPin className="h-3 w-3 text-purple-500" />
                        <span className="truncate font-medium">{event.location}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-2">
                        <Clock className="h-3 w-3 text-purple-500" />
                        <span className="font-medium">{event.time}</span>
                      </div>
                    </div>

                    {/* Event type indicator */}
                    <div className="flex items-center justify-between">
                      <span className={`text-xs px-2 py-1 rounded-full ${getTypeColor(event.type)} font-medium`}>
                        {event.type.toUpperCase()}
                      </span>
                      
                      {/* Priority indicator */}
                      <div className="flex items-center space-x-1">
                        {event.priority === 'high' && (
                          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                        )}
                        {event.priority === 'medium' && (
                          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        )}
                        {event.priority === 'low' && (
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        )}
                        <span className="text-xs text-gray-500 font-medium">
                          {event.priority} priority
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <button className="w-full text-center text-sm text-purple-600 hover:text-purple-800 font-medium bg-purple-50 hover:bg-purple-100 rounded-lg py-2 transition-all duration-300 transform hover:scale-105 border border-purple-200">
          <div className="flex items-center justify-center space-x-2">
            <Bell className="h-4 w-4" />
            <span>View All Events</span>
            <ExternalLink className="h-4 w-4" />
          </div>
        </button>
      </div>
    </div>
  );
}