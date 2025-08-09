import React, { useState } from 'react';
import { Utensils, Star, Clock, Users, Heart, MapPin, Phone, ChefHat, TrendingUp } from 'lucide-react';

interface FoodItem {
  id: number;
  name: string;
  description: string;
  price: string;
  rating: number;
  waitTime: string;
  popularity: string;
  image: string;
  category: string;
  restaurant: string;
  location: string;
  isFavorite: boolean;
  isSpicy: boolean;
  isVegetarian: boolean;
}

const famousFoods: FoodItem[] = [
  {
    id: 1,
    name: "Signature Street Tacos",
    description: "Authentic Mexican tacos with marinated pork, fresh cilantro, and homemade salsa.",
    price: "$8.99",
    rating: 4.9,
    waitTime: "15 min",
    popularity: "🔥 Hot",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop",
    category: "Mexican",
    restaurant: "El Pueblo Taqueria",
    location: "Downtown Market",
    isFavorite: false,
    isSpicy: true,
    isVegetarian: false
  },
  {
    id: 2,
    name: "Artisan Pizza Margherita",
    description: "Wood-fired pizza with San Marzano tomatoes, fresh mozzarella, and basil.",
    price: "$18.99",
    rating: 4.8,
    waitTime: "25 min",
    popularity: "⭐ Popular",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
    category: "Italian",
    restaurant: "Bella Vista Pizzeria",
    location: "Riverside District",
    isFavorite: false,
    isSpicy: false,
    isVegetarian: true
  },
  {
    id: 3,
    name: "Gourmet Burger Deluxe",
    description: "Angus beef patty with aged cheddar, caramelized onions, and secret sauce.",
    price: "$16.99",
    rating: 4.7,
    waitTime: "20 min",
    popularity: "📈 Trending",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    category: "American",
    restaurant: "The Burger Joint",
    location: "Food Court",
    isFavorite: false,
    isSpicy: false,
    isVegetarian: false
  },
  {
    id: 4,
    name: "Sushi Master Roll",
    description: "Premium salmon, avocado, and cucumber roll with wasabi and ginger.",
    price: "$24.99",
    rating: 4.9,
    waitTime: "30 min",
    popularity: "🌟 Premium",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
    category: "Japanese",
    restaurant: "Sakura Sushi",
    location: "Uptown Plaza",
    isFavorite: false,
    isSpicy: false,
    isVegetarian: false
  }
];

export default function FamousFood() {
  const [foods, setFoods] = useState<FoodItem[]>(famousFoods);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showFavorites, setShowFavorites] = useState(false);

  const categories = ['All', 'Mexican', 'Italian', 'American', 'Japanese', 'Asian', 'Mediterranean'];

  const toggleFavorite = (id: number) => {
    setFoods(prev => prev.map(food => 
      food.id === id ? { ...food, isFavorite: !food.isFavorite } : food
    ));
  };

  const filteredFoods = foods.filter(food => {
    const categoryMatch = selectedCategory === 'All' || food.category === selectedCategory;
    const favoriteMatch = !showFavorites || food.isFavorite;
    return categoryMatch && favoriteMatch;
  });

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-600 p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold flex items-center space-x-3">
              <Utensils className="h-8 w-8 animate-pulse" />
              <span>Famous Food & Restaurants</span>
            </h3>
            <p className="text-orange-100 mt-1">Explore the city's culinary delights and top-rated eateries</p>
          </div>
          <div className="hidden sm:flex items-center space-x-3">
            <button
              onClick={() => setShowFavorites(!showFavorites)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                showFavorites 
                  ? 'bg-white text-orange-600 shadow-lg' 
                  : 'bg-white/20 backdrop-blur-sm hover:bg-white/30'
              }`}
            >
              <Heart className={`h-4 w-4 inline mr-2 ${showFavorites ? 'fill-current' : ''}`} />
              Favorites
            </button>
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <span className="text-sm font-medium">{foods.length} Dishes</span>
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
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Food Grid */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredFoods.map((food) => (
            <div
              key={food.id}
              className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Popularity Badge */}
                <div className="absolute top-3 left-3">
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-medium animate-pulse">
                    {food.popularity}
                  </span>
                </div>

                {/* Dietary Badges */}
                <div className="absolute top-3 right-3 flex space-x-2">
                  {food.isSpicy && (
                    <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                      🌶️ Spicy
                    </span>
                  )}
                  {food.isVegetarian && (
                    <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                      🌱 Veg
                    </span>
                  )}
                </div>

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(food.id)}
                  className="absolute top-16 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-300 transform hover:scale-110"
                >
                  <Heart 
                    className={`h-5 w-5 ${
                      food.isFavorite ? 'text-red-500 fill-current' : 'text-gray-600'
                    }`} 
                  />
                </button>

                {/* Rating */}
                <div className="absolute bottom-3 left-3 flex items-center space-x-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-bold text-gray-800">{food.rating}</span>
                </div>

                {/* Price */}
                <div className="absolute bottom-3 right-3 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {food.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">
                  {food.name}
                </h4>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {food.description}
                </p>

                {/* Restaurant Info */}
                <div className="flex items-center space-x-2 text-sm text-gray-500 mb-3">
                  <ChefHat className="h-4 w-4" />
                  <span className="font-medium">{food.restaurant}</span>
                </div>

                {/* Location */}
                <div className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
                  <MapPin className="h-4 w-4" />
                  <span>{food.location}</span>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{food.waitTime}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4" />
                    <span>{food.category}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-2">
                  <button className="flex-1 bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                    <Phone className="h-4 w-4" />
                    <span>Order Now</span>
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-300">
                    <MapPin className="h-4 w-4" />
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
