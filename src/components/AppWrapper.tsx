import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import CityChangeNotification from './CityChangeNotification';

interface AppWrapperProps {
  children: React.ReactNode;
}

export default function AppWrapper({ children }: AppWrapperProps) {
  const { selectedCity } = useData();
  const [showNotification, setShowNotification] = useState(false);
  const [previousCity, setPreviousCity] = useState(selectedCity);

  useEffect(() => {
    if (previousCity.id !== selectedCity.id) {
      setShowNotification(true);
      setPreviousCity(selectedCity);
    }
  }, [selectedCity, previousCity]);

  return (
    <>
      {children}
      <CityChangeNotification
        city={selectedCity}
        isVisible={showNotification}
        onClose={() => setShowNotification(false)}
      />
    </>
  );
}
