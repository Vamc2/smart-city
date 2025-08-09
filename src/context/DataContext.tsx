import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface TrafficData {
  area: string;
  congestionLevel: number;
  averageSpeed: number;
  incidents: number;
}

interface PollutionData {
  area: string;
  aqi: number;
  pm25: number;
  co2: number;
  status: 'good' | 'moderate' | 'unhealthy' | 'hazardous';
}

interface CityEvent {
  id: string;
  title: string;
  location: string;
  time: string;
  type: 'traffic' | 'emergency' | 'maintenance' | 'event';
  priority: 'low' | 'medium' | 'high';
}

interface ChartDataPoint {
  time: string;
  traffic: number;
  pollution: number;
  events: number;
}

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

interface DataContextType {
  selectedCity: City;
  setSelectedCity: (city: City) => void;
  trafficData: TrafficData[];
  pollutionData: PollutionData[];
  cityEvents: CityEvent[];
  chartData: ChartDataPoint[];
  lastUpdate: Date;
  isLive: boolean;
  toggleLiveUpdates: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [selectedCity, setSelectedCity] = useState<City>({
    id: 'mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    population: '20.4M',
    timezone: 'IST (UTC+5:30)',
    coordinates: { lat: 19.0760, lng: 72.8777 }
  });
  const [trafficData, setTrafficData] = useState<TrafficData[]>([]);
  const [pollutionData, setPollutionData] = useState<PollutionData[]>([]);
  const [cityEvents, setCityEvents] = useState<CityEvent[]>([]);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isLive, setIsLive] = useState(true);

  const generateTrafficData = (): TrafficData[] => [
    {
      area: 'Downtown',
      congestionLevel: Math.floor(Math.random() * 40) + 60,
      averageSpeed: Math.floor(Math.random() * 20) + 25,
      incidents: Math.floor(Math.random() * 5)
    },
    {
      area: 'Business District',
      congestionLevel: Math.floor(Math.random() * 30) + 45,
      averageSpeed: Math.floor(Math.random() * 15) + 30,
      incidents: Math.floor(Math.random() * 3)
    },
    {
      area: 'Residential North',
      congestionLevel: Math.floor(Math.random() * 25) + 20,
      averageSpeed: Math.floor(Math.random() * 10) + 40,
      incidents: Math.floor(Math.random() * 2)
    },
    {
      area: 'Industrial Zone',
      congestionLevel: Math.floor(Math.random() * 35) + 35,
      averageSpeed: Math.floor(Math.random() * 18) + 35,
      incidents: Math.floor(Math.random() * 4)
    }
  ];

  const generatePollutionData = (): PollutionData[] => {
    const areas = ['Downtown', 'Business District', 'Residential North', 'Industrial Zone'];
    return areas.map(area => {
      const aqi = Math.floor(Math.random() * 200) + 50;
      const pm25 = Math.floor(Math.random() * 75) + 15;
      const co2 = Math.floor(Math.random() * 150) + 300;
      
      let status: 'good' | 'moderate' | 'unhealthy' | 'hazardous';
      if (aqi <= 100) status = 'good';
      else if (aqi <= 150) status = 'moderate';
      else if (aqi <= 200) status = 'unhealthy';
      else status = 'hazardous';

      return { area, aqi, pm25, co2, status };
    });
  };

  const generateCityEvents = (): CityEvent[] => {
    const eventTypes = ['traffic', 'emergency', 'maintenance', 'event'] as const;
    const priorities = ['low', 'medium', 'high'] as const;
    const locations = ['Main St & 5th Ave', 'Central Park', 'Highway 101', 'City Hall', 'Metro Station'];
    const titles = [
      'Traffic Accident Reported',
      'Road Maintenance Started',
      'Public Event in Progress',
      'Emergency Response Active',
      'Construction Work',
      'Festival Setup',
      'Medical Emergency',
      'Water Main Break'
    ];

    return Array.from({ length: 6 }, (_, i) => ({
      id: `event-${i}`,
      title: titles[Math.floor(Math.random() * titles.length)],
      location: locations[Math.floor(Math.random() * locations.length)],
      time: new Date(Date.now() - Math.random() * 3600000).toLocaleTimeString(),
      type: eventTypes[Math.floor(Math.random() * eventTypes.length)],
      priority: priorities[Math.floor(Math.random() * priorities.length)]
    }));
  };

  const updateChartData = () => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit' 
    });

    setChartData(prev => {
      const newData = [...prev, {
        time: timeStr,
        traffic: Math.floor(Math.random() * 100),
        pollution: Math.floor(Math.random() * 200) + 50,
        events: Math.floor(Math.random() * 10)
      }].slice(-20); // Keep only last 20 data points
      return newData;
    });
  };

  useEffect(() => {
    // Initialize data
    setTrafficData(generateTrafficData());
    setPollutionData(generatePollutionData());
    setCityEvents(generateCityEvents());
    updateChartData();
  }, []);

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setTrafficData(generateTrafficData());
      setPollutionData(generatePollutionData());
      setCityEvents(generateCityEvents());
      updateChartData();
      setLastUpdate(new Date());
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, [isLive]);

  const toggleLiveUpdates = () => {
    setIsLive(!isLive);
  };

  return (
    <DataContext.Provider value={{
      selectedCity,
      setSelectedCity,
      trafficData,
      pollutionData,
      cityEvents,
      chartData,
      lastUpdate,
      isLive,
      toggleLiveUpdates
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}