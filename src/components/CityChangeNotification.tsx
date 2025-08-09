import React, { useEffect, useState } from 'react';
import { MapPin, CheckCircle, X } from 'lucide-react';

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

interface CityChangeNotificationProps {
  city: City;
  isVisible: boolean;
  onClose: () => void;
}

export default function CityChangeNotification({ city, isVisible, onClose }: CityChangeNotificationProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setIsAnimating(true);
      const timer = setTimeout(() => {
        setIsAnimating(false);
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className={`fixed top-24 right-4 z-50 transform transition-all duration-500 ${
      isAnimating ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
    }`}>
      <div className="bg-white rounded-xl shadow-2xl border border-green-200 p-4 max-w-sm">
        <div className="flex items-start space-x-3">
          <div className="bg-green-100 p-2 rounded-full">
            <CheckCircle className="h-5 w-5 text-green-600" />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900">City Changed Successfully</h4>
            <p className="text-sm text-gray-600 mt-1">
              Now viewing data for <span className="font-medium text-blue-600">{city.name}</span>, {city.state}
            </p>
            <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
              <span>👥 {city.population}</span>
              <span>🕐 {city.timezone}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
