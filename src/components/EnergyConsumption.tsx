import React, { useState, useEffect } from 'react';
import { Zap, TrendingUp, TrendingDown, Lightbulb, Leaf, Target, AlertTriangle, CheckCircle, Clock, DollarSign, BarChart3 } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface EnergyData {
  time: string;
  consumption: number;
  cost: number;
  efficiency: number;
}

interface EnergySource {
  name: string;
  value: number;
  color: string;
  percentage: number;
}

interface Suggestion {
  id: number;
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  category: string;
  estimatedSavings: string;
  implementationTime: string;
  isImplemented: boolean;
}

const energyData: EnergyData[] = [
  { time: '00:00', consumption: 45, cost: 12.5, efficiency: 78 },
  { time: '04:00', consumption: 38, cost: 10.2, efficiency: 82 },
  { time: '08:00', consumption: 85, cost: 23.1, efficiency: 65 },
  { time: '12:00', consumption: 120, cost: 32.8, efficiency: 58 },
  { time: '16:00', consumption: 95, cost: 25.9, efficiency: 72 },
  { time: '20:00', consumption: 110, cost: 30.1, efficiency: 68 },
  { time: '24:00', consumption: 52, cost: 14.2, efficiency: 80 }
];

const energySources: EnergySource[] = [
  { name: 'Solar', value: 35, color: '#fbbf24', percentage: 35 },
  { name: 'Wind', value: 25, color: '#60a5fa', percentage: 25 },
  { name: 'Hydro', value: 20, color: '#34d399', percentage: 20 },
  { name: 'Grid', value: 20, color: '#f87171', percentage: 20 }
];

const suggestions: Suggestion[] = [
  {
    id: 1,
    title: "Switch to LED Lighting",
    description: "Replace traditional bulbs with energy-efficient LED lights across all city buildings",
    impact: 'high',
    category: 'Lighting',
    estimatedSavings: "$45,000/year",
    implementationTime: "3 months",
    isImplemented: false
  },
  {
    id: 2,
    title: "Smart Grid Implementation",
    description: "Deploy intelligent grid systems for better energy distribution and load balancing",
    impact: 'high',
    category: 'Infrastructure',
    estimatedSavings: "$120,000/year",
    implementationTime: "12 months",
    isImplemented: false
  },
  {
    id: 3,
    title: "Solar Panel Installation",
    description: "Install solar panels on government buildings and public facilities",
    impact: 'high',
    category: 'Renewable',
    estimatedSavings: "$85,000/year",
    implementationTime: "8 months",
    isImplemented: true
  },
  {
    id: 4,
    title: "Energy Monitoring System",
    description: "Implement real-time energy monitoring and analytics platform",
    impact: 'medium',
    category: 'Technology',
    estimatedSavings: "$25,000/year",
    implementationTime: "4 months",
    isImplemented: false
  },
  {
    id: 5,
    title: "Building Automation",
    description: "Automate HVAC and lighting systems based on occupancy and time",
    impact: 'medium',
    category: 'Automation',
    estimatedSavings: "$35,000/year",
    implementationTime: "6 months",
    isImplemented: false
  },
  {
    id: 6,
    title: "Public Awareness Campaign",
    description: "Launch city-wide campaign to promote energy conservation practices",
    impact: 'low',
    category: 'Education',
    estimatedSavings: "$15,000/year",
    implementationTime: "2 months",
    isImplemented: false
  }
];

export default function EnergyConsumption() {
  const [currentConsumption, setCurrentConsumption] = useState(95);
  const [currentCost, setCurrentCost] = useState(25.9);
  const [currentEfficiency, setCurrentEfficiency] = useState(72);
  const [selectedSuggestions, setSelectedSuggestions] = useState<Suggestion[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time updates
      setCurrentConsumption(prev => prev + (Math.random() - 0.5) * 10);
      setCurrentCost(prev => prev + (Math.random() - 0.5) * 2);
      setCurrentEfficiency(prev => Math.max(50, Math.min(95, prev + (Math.random() - 0.5) * 5)));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const toggleSuggestion = (suggestion: Suggestion) => {
    if (selectedSuggestions.find(s => s.id === suggestion.id)) {
      setSelectedSuggestions(prev => prev.filter(s => s.id !== suggestion.id));
    } else {
      setSelectedSuggestions(prev => [...prev, suggestion]);
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getImpactText = (impact: string) => {
    switch (impact) {
      case 'high': return 'High Impact';
      case 'medium': return 'Medium Impact';
      case 'low': return 'Low Impact';
      default: return 'Unknown';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold flex items-center space-x-3">
              <Zap className="h-8 w-8 animate-pulse" />
              <span>Energy Consumption & Optimization</span>
            </h3>
            <p className="text-green-100 mt-1">Monitor energy usage and discover optimization opportunities</p>
          </div>
          <div className="hidden sm:flex items-center space-x-3">
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <span className="text-sm font-medium">Live Updates</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <span className="text-sm font-medium">Green City Initiative</span>
            </div>
          </div>
        </div>
      </div>

      {/* Real-time Metrics */}
      <div className="p-6 border-b border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Current Consumption */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-blue-900">Current Consumption</h4>
              <Zap className="h-6 w-6 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-blue-900 mb-2">
              {currentConsumption.toFixed(1)} MW
            </div>
            <div className="flex items-center text-sm text-blue-700">
              <TrendingUp className="h-4 w-4 mr-1" />
              <span>+2.3% from yesterday</span>
            </div>
          </div>

          {/* Current Cost */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl border border-green-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-green-900">Hourly Cost</h4>
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-green-900 mb-2">
              ${currentCost.toFixed(2)}
            </div>
            <div className="flex items-center text-sm text-green-700">
              <TrendingDown className="h-4 w-4 mr-1" />
              <span>-1.8% from yesterday</span>
            </div>
          </div>

          {/* Efficiency Score */}
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl border border-purple-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-purple-900">Efficiency Score</h4>
              <Target className="h-6 w-6 text-purple-600" />
            </div>
            <div className="text-3xl font-bold text-purple-900 mb-2">
              {currentEfficiency.toFixed(0)}%
            </div>
            <div className="flex items-center text-sm text-purple-700">
              <CheckCircle className="h-4 w-4 mr-1" />
              <span>Above average</span>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="p-6 border-b border-gray-100">
        <h4 className="text-xl font-semibold text-gray-800 mb-6">Energy Analytics</h4>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Consumption Trend */}
          <div>
            <h5 className="text-lg font-medium text-gray-700 mb-4">24-Hour Consumption Trend</h5>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={energyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="consumption" stroke="#3b82f6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Energy Sources */}
          <div>
            <h5 className="text-lg font-medium text-gray-700 mb-4">Energy Source Distribution</h5>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={energySources}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {energySources.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-2 mt-4">
              {energySources.map((source) => (
                <div key={source.name} className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: source.color }}></div>
                  <span className="text-sm text-gray-600">{source.name}: {source.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Optimization Suggestions */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-xl font-semibold text-gray-800">Energy Optimization Suggestions</h4>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <span>{suggestions.filter(s => s.isImplemented).length} implemented</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {suggestions.map((suggestion) => (
            <div
              key={suggestion.id}
              className={`group p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
                selectedSuggestions.find(s => s.id === suggestion.id)
                  ? 'border-green-500 bg-green-50 shadow-lg'
                  : 'border-gray-200 hover:border-green-300 hover:shadow-md'
              }`}
              onClick={() => toggleSuggestion(suggestion)}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${getImpactColor(suggestion.impact)}`}></div>
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                    {getImpactText(suggestion.impact)}
                  </span>
                </div>
                {suggestion.isImplemented && (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                )}
              </div>

              {/* Title */}
              <h5 className="font-semibold text-gray-900 mb-2 group-hover:text-green-600 transition-colors duration-300">
                {suggestion.title}
              </h5>

              {/* Description */}
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {suggestion.description}
              </p>

              {/* Category */}
              <div className="flex items-center space-x-2 mb-3">
                <Leaf className="h-4 w-4 text-green-500" />
                <span className="text-xs font-medium text-gray-500">{suggestion.category}</span>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-1 text-green-600">
                  <DollarSign className="h-4 w-4" />
                  <span className="font-medium">{suggestion.estimatedSavings}</span>
                </div>
                <div className="flex items-center space-x-1 text-gray-500">
                  <Clock className="h-4 w-4" />
                  <span>{suggestion.implementationTime}</span>
                </div>
              </div>

              {/* Action Button */}
              <button className="w-full mt-3 py-2 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-300 transform hover:scale-105">
                {suggestion.isImplemented ? 'View Details' : 'Implement Now'}
              </button>
            </div>
          ))}
        </div>

        {/* Selected Suggestions Summary */}
        {selectedSuggestions.length > 0 && (
          <div className="mt-8 p-4 bg-blue-50 rounded-xl border border-blue-200">
            <h5 className="font-semibold text-blue-900 mb-3">
              Selected Optimization Plans ({selectedSuggestions.length})
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedSuggestions.map((suggestion) => (
                <div key={suggestion.id} className="flex items-center justify-between p-3 bg-white rounded-lg">
                  <span className="font-medium text-gray-800">{suggestion.title}</span>
                  <span className="text-sm text-green-600 font-medium">{suggestion.estimatedSavings}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div className="text-sm text-blue-700">
                Total Estimated Savings: $
                {selectedSuggestions
                  .reduce((total, s) => total + parseFloat(s.estimatedSavings.replace(/[^0-9.]/g, '')), 0)
                  .toLocaleString()}
                /year
              </div>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300">
                Create Action Plan
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
