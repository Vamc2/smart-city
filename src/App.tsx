import React from 'react';
import Dashboard from './components/Dashboard';
import { DataProvider } from './context/DataContext';
import CityBannerWrapper from './components/CityBannerWrapper';
import AppWrapper from './components/AppWrapper';

function App() {
  return (
    <DataProvider>
      <AppWrapper>
        {/* Animated glass background */}
        <div className="glass-background"></div>
        
        {/* Main content with glass container */}
        <div className="min-h-screen relative">
          <div className="glass-container min-h-screen">
            <CityBannerWrapper />
            <Dashboard />
          </div>
        </div>
      </AppWrapper>
    </DataProvider>
  );
}

export default App;