import React from 'react';
import { useData } from '../context/DataContext';
import CityBanner from './CityBanner';

export default function CityBannerWrapper() {
  const { selectedCity } = useData();
  
  return <CityBanner city={selectedCity} />;
}
