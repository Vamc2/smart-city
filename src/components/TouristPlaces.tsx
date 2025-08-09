import React, { useState } from 'react';
import { MapPin, Star, Clock, Users, Heart, Share2, Navigation } from 'lucide-react';

interface TouristPlace {
  id: number;
  name: string;
  description: string;
  rating: number;
  visitors: string;
  bestTime: string;
  image: string;
  category: string;
  isFavorite: boolean;
}

const touristPlaces: TouristPlace[] = [
  {
    id: 1,
    name: "Historic Downtown Plaza",
    description: "A vibrant cultural hub featuring colonial architecture, street performers, and artisan markets.",
    rating: 4.8,
    visitors: "2.5K daily",
    bestTime: "Sunset",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop",
    category: "Cultural",
    isFavorite: false
  },
  {
    id: 2,
    name: "Riverside Botanical Gardens",
    description: "Lush gardens with exotic plants, walking trails, and peaceful meditation spots.",
    rating: 4.6,
    visitors: "1.8K daily",
    bestTime: "Morning",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    category: "Nature",
    isFavorite: false
  },
  {
    id: 3,
    name: "Modern Art Museum",
    description: "Contemporary art exhibitions, interactive installations, and rooftop café with city views.",
    rating: 4.7,
    visitors: "1.2K daily",
    bestTime: "Afternoon",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop",
    category: "Arts",
    isFavorite: false
  },
  {
    id: 4,
    name: "Skyline Observation Deck",
    description: "Panoramic city views, sunset watching, and romantic dining experiences.",
    rating: 4.9,
    visitors: "3.1K daily",
    bestTime: "Sunset",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop",
    category: "Scenic",
    isFavorite: false
  }
];

export default function TouristPlaces() {
  const [places, setPlaces] = useState<TouristPlace[]>(touristPlaces);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Cultural', 'Nature', 'Arts', 'Scenic'];

  const toggleFavorite = (id: number) => {
    setPlaces(prev => prev.map(place => 
      place.id === id ? { ...place, isFavorite: !place.isFavorite } : place
    ));
  };

  const filteredPlaces = selectedCategory === 'All' 
    ? places 
    : places.filter(place => place.category === selectedCategory);

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold flex items-center space-x-3">
              <MapPin className="h-8 w-8 animate-pulse" />
              <span>Tourist Attractions</span>
            </h3>
            <p className="text-purple-100 mt-1">Discover the city's most popular destinations</p>
          </div>
          <div className="hidden sm:block">
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <span className="text-sm font-medium">{places.length} Locations</span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                selectedCategory === category
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Places Grid */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPlaces.map((place) => (
            <div
              key={place.id}
              className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-xs font-medium">
                    {place.category}
                  </span>
                </div>

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(place.id)}
                  className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-300 transform hover:scale-110"
                >
                  <Heart 
                    className={`h-5 w-5 ${
                      place.isFavorite ? 'text-red-500 fill-current' : 'text-gray-600'
                    }`} 
                  />
                </button>

                {/* Rating */}
                <div className="absolute bottom-3 left-3 flex items-center space-x-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-bold text-gray-800">{place.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors duration-300">
                  {place.name}
                </h4>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {place.description}
                </p>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>{place.visitors}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>Best: {place.bestTime}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-2">
                  <button className="flex-1 bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                    <Navigation className="h-4 w-4" />
                    <span>Navigate</span>
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-300">
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
