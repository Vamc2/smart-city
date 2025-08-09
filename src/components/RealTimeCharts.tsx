import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useData } from '../context/DataContext';
import { TrendingUp, Activity, BarChart3 } from 'lucide-react';

export default function RealTimeCharts() {
  const { chartData } = useData();

  return (
    <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-xl border-2 border-blue-100 p-6 hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02]">
      {/* Header with animated icon */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/20 rounded-xl blur-sm animate-pulse"></div>
            <div className="relative bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-2 shadow-lg">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Real-Time Analytics</h3>
            <p className="text-sm text-gray-600">Live performance metrics</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 bg-blue-50 rounded-lg px-3 py-1 border border-blue-200">
          <Activity className="h-4 w-4 text-blue-600 animate-pulse" />
          <span className="text-sm font-medium text-blue-700">Live</span>
        </div>
      </div>

      <div className="space-y-8">
        {/* Traffic & Events Chart */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="h-4 w-4 text-blue-600" />
            <h4 className="text-sm font-semibold text-gray-700">Traffic & Events</h4>
            <div className="flex items-center space-x-4 text-xs text-gray-500">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Traffic</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Events</span>
              </div>
            </div>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="time" 
                  stroke="#666" 
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis stroke="#666" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                    fontSize: '12px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="traffic" 
                  stroke="#3B82F6" 
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff' }}
                  name="Traffic %"
                />
                <Line 
                  type="monotone" 
                  dataKey="events" 
                  stroke="#10B981" 
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#10B981', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6, fill: '#10B981', strokeWidth: 2, stroke: '#fff' }}
                  name="Events"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Air Quality Index Chart */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            <h4 className="text-sm font-semibold text-gray-700">Air Quality Index</h4>
            <div className="flex items-center space-x-4 text-xs text-gray-500">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span>AQI</span>
              </div>
            </div>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="pollutionGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FEF3C7" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#FEF3C7" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="time" 
                  stroke="#666" 
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis stroke="#666" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                    fontSize: '12px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="pollution" 
                  stroke="#F59E0B" 
                  fill="url(#pollutionGradient)"
                  strokeWidth={3}
                  name="AQI"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-3 text-white text-center">
            <div className="text-xs opacity-80 mb-1">Avg Traffic</div>
            <div className="text-lg font-bold">
              {Math.round(chartData.reduce((sum, d) => sum + d.traffic, 0) / chartData.length)}%
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-3 text-white text-center">
            <div className="text-xs opacity-80 mb-1">Avg Events</div>
            <div className="text-lg font-bold">
              {Math.round(chartData.reduce((sum, d) => sum + d.events, 0) / chartData.length)}
            </div>
          </div>
          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-3 text-white text-center">
            <div className="text-xs opacity-80 mb-1">Avg AQI</div>
            <div className="text-lg font-bold">
              {Math.round(chartData.reduce((sum, d) => sum + d.pollution, 0) / chartData.length)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}