import React, { useState } from 'react';
import { Activity, Settings, Bell, Play, Pause, MapPin, Wifi, Signal, Menu, X, Home, Map, Zap, Cloud, Utensils, Users } from 'lucide-react';
import { useData } from '../context/DataContext';
import { formatDistanceToNow } from 'date-fns';
import CitySelector from './CitySelector';

export default function Header() {
  const { selectedCity, setSelectedCity, lastUpdate, isLive, toggleLiveUpdates } = useData();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { name: 'Dashboard', icon: Home, href: '#dashboard' },
    { name: 'Weather', icon: Cloud, href: '#weather' },
    { name: 'Energy', icon: Zap, href: '#energy' },
    { name: 'Tourism', icon: Map, href: '#tourism' },
    { name: 'Food', icon: Utensils, href: '#food' },
    { name: 'Community', icon: Users, href: '#community' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="relative glass-strong shadow-2xl overflow-hidden border-b border-white/20">
      {/* Enhanced animated background elements */}
      <div className="absolute inset-0 bg-black/10">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-4 left-4 w-2 h-2 bg-white/20 rounded-full animate-ping"></div>
          <div className="absolute top-8 right-8 w-1 h-1 bg-white/30 rounded-full animate-pulse"></div>
          <div className="absolute bottom-6 left-1/4 w-1.5 h-1.5 bg-white/25 rounded-full animate-bounce"></div>
          <div className="absolute top-1/2 left-1/3 w-1 h-1 bg-white/20 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/4 right-1/4 w-0.5 h-0.5 bg-white/40 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* City Selector - Top Section */}
        <div className="flex justify-center py-4 border-b border-white/20">
          <CitySelector 
            selectedCity={selectedCity}
            onCityChange={setSelectedCity}
          />
        </div>
        
        <div className="flex justify-between items-center h-20">
          {/* Logo and Title */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 rounded-xl blur-sm group-hover:blur-md transition-all duration-300"></div>
                <div className="relative glass rounded-xl p-3">
                  <Activity className="h-8 w-8 text-primary animate-pulse" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white tracking-tight">Smart City Hub</h1>
                <p className="text-secondary text-sm font-medium">Real-time Urban Intelligence</p>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="group px-4 py-2 glass-dark rounded-xl transition-all duration-300 transform hover:scale-105 text-main hover:text-primary"
              >
                <div className="flex items-center space-x-2">
                  <item.icon className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-sm font-medium">{item.name}</span>
                </div>
              </button>
            ))}
          </nav>

          {/* Right Side Controls */}
          <div className="flex items-center space-x-6">
            {/* City Status Indicators */}
            <div className="hidden md:flex items-center space-x-4 text-main">
              <div className="flex items-center space-x-2 group glass-dark rounded-lg px-3 py-2">
                <div className="relative">
                  <Wifi className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                </div>
                <span className="text-sm font-medium">Connected</span>
              </div>
              <div className="flex items-center space-x-2 group glass-dark rounded-lg px-3 py-2">
                <div className="relative">
                  <Signal className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                </div>
                <span className="text-sm font-medium">Optimal</span>
              </div>
            </div>

            {/* Live Status */}
            <div className="flex items-center space-x-3 glass rounded-xl px-4 py-2">
              <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`} />
              <span className="text-sm text-white font-medium">
                {isLive ? 'LIVE' : 'PAUSED'}
              </span>
              <span className="text-xs text-main">
                {formatDistanceToNow(lastUpdate, { addSuffix: true })}
              </span>
            </div>

            {/* Control Buttons */}
            <div className="flex items-center space-x-2">
              <button
                onClick={toggleLiveUpdates}
                className={`btn-cta p-3 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  isLive 
                    ? 'opacity-100' 
                    : 'opacity-60 hover:opacity-100'
                }`}
                title={isLive ? 'Pause Updates' : 'Resume Updates'}
              >
                {isLive ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </button>

              <button className="p-3 glass-dark rounded-xl transition-all duration-300 transform hover:scale-105 relative group text-main hover:text-primary">
                <Bell className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 status-error"></div>
              </button>

              <button className="p-3 glass-dark rounded-xl transition-all duration-300 transform hover:scale-105 text-main hover:text-primary">
                <Settings className="h-5 w-5" />
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-3 glass-dark rounded-xl transition-all duration-300 text-main hover:text-primary"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden glass-container rounded-b-2xl overflow-hidden animate-in slide-in-from-top-2 duration-300">
            <nav className="p-4">
              <div className="grid grid-cols-2 gap-2">
                {navigationItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className="flex items-center space-x-3 p-3 glass-dark rounded-xl transition-all duration-300 text-main hover:text-primary"
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="text-sm font-medium">{item.name}</span>
                  </button>
                ))}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}