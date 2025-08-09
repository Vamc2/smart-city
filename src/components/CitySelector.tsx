import React, { useState } from 'react';
import { MapPin, ChevronDown, Search, Globe } from 'lucide-react';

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

const indianCities: City[] = [
  // Andhra Pradesh
  { id: 'visakhapatnam', name: 'Visakhapatnam', state: 'Andhra Pradesh', population: '2.0M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 17.6868, lng: 83.2185 } },
  { id: 'vijayawada', name: 'Vijayawada', state: 'Andhra Pradesh', population: '1.5M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 16.5062, lng: 80.6480 } },
  { id: 'guntur', name: 'Guntur', state: 'Andhra Pradesh', population: '1.2M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 16.2991, lng: 80.4575 } },
  { id: 'nellore', name: 'Nellore', state: 'Andhra Pradesh', population: '0.6M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 14.4426, lng: 79.9865 } },
  { id: 'tirupati', name: 'Tirupati', state: 'Andhra Pradesh', population: '0.4M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 13.6288, lng: 79.4192 } },
  { id: 'kurnool', name: 'Kurnool', state: 'Andhra Pradesh', population: '0.5M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 15.8281, lng: 78.0373 } },

  // Arunachal Pradesh
  { id: 'itanagar', name: 'Itanagar', state: 'Arunachal Pradesh', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 27.0844, lng: 93.6053 } },
  { id: 'naharlagun', name: 'Naharlagun', state: 'Arunachal Pradesh', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 27.1044, lng: 93.6953 } },
  { id: 'pasighat', name: 'Pasighat', state: 'Arunachal Pradesh', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 28.0665, lng: 95.3268 } },

  // Assam
  { id: 'guwahati', name: 'Guwahati', state: 'Assam', population: '1.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 26.1833, lng: 91.7500 } },
  { id: 'dibrugarh', name: 'Dibrugarh', state: 'Assam', population: '0.2M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 27.4728, lng: 95.0195 } },
  { id: 'silchar', name: 'Silchar', state: 'Assam', population: '0.2M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 24.8333, lng: 92.7833 } },
  { id: 'jorhat', name: 'Jorhat', state: 'Assam', population: '0.2M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 26.7500, lng: 94.2167 } },
  { id: 'tezpur', name: 'Tezpur', state: 'Assam', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 26.6333, lng: 92.8000 } },

  // Bihar
  { id: 'patna', name: 'Patna', state: 'Bihar', population: '2.0M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 25.5941, lng: 85.1376 } },
  { id: 'gaya', name: 'Gaya', state: 'Bihar', population: '0.5M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 24.7914, lng: 85.0000 } },
  { id: 'muzaffarpur', name: 'Muzaffarpur', state: 'Bihar', population: '0.4M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 26.1200, lng: 85.3833 } },
  { id: 'bhagalpur', name: 'Bhagalpur', state: 'Bihar', population: '0.4M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 25.2500, lng: 87.0000 } },
  { id: 'purnia', name: 'Purnia', state: 'Bihar', population: '0.3M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 25.7833, lng: 87.4667 } },

  // Chhattisgarh
  { id: 'raipur', name: 'Raipur', state: 'Chhattisgarh', population: '1.0M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 21.2514, lng: 81.6296 } },
  { id: 'bilaspur', name: 'Bilaspur', state: 'Chhattisgarh', population: '0.3M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 22.0800, lng: 82.1500 } },
  { id: 'durg', name: 'Durg', state: 'Chhattisgarh', population: '0.3M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 21.1833, lng: 81.2833 } },
  { id: 'bhilai', name: 'Bhilai', state: 'Chhattisgarh', population: '0.6M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 21.2167, lng: 81.4333 } },
  { id: 'korba', name: 'Korba', state: 'Chhattisgarh', population: '0.4M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 22.3500, lng: 82.7500 } },

  // Goa
  { id: 'panaji', name: 'Panaji', state: 'Goa', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 15.4909, lng: 73.8278 } },
  { id: 'margao', name: 'Margao', state: 'Goa', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 15.2993, lng: 73.9862 } },
  { id: 'vascodagama', name: 'Vasco da Gama', state: 'Goa', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 15.3989, lng: 73.8144 } },

  // Gujarat
  { id: 'ahmedabad', name: 'Ahmedabad', state: 'Gujarat', population: '7.2M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 23.0225, lng: 72.5714 } },
  { id: 'surat', name: 'Surat', state: 'Gujarat', population: '6.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 21.1702, lng: 72.8311 } },
  { id: 'vadodara', name: 'Vadodara', state: 'Gujarat', population: '1.8M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 22.3072, lng: 73.1812 } },
  { id: 'rajkot', name: 'Rajkot', state: 'Gujarat', population: '1.3M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 22.3039, lng: 70.8022 } },
  { id: 'bhavnagar', name: 'Bhavnagar', state: 'Gujarat', population: '0.6M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 21.7645, lng: 72.1519 } },
  { id: 'jamnagar', name: 'Jamnagar', state: 'Gujarat', population: '0.6M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 22.4707, lng: 70.0577 } },

  // Haryana
  { id: 'gurugram', name: 'Gurugram (Gurgaon)', state: 'Haryana', population: '1.5M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 28.4595, lng: 77.0266 } },
  { id: 'faridabad', name: 'Faridabad', state: 'Haryana', population: '1.4M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 28.4089, lng: 77.3178 } },
  { id: 'hisar', name: 'Hisar', state: 'Haryana', population: '0.3M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 29.1492, lng: 75.7217 } },
  { id: 'panipat', name: 'Panipat', state: 'Haryana', population: '0.3M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 29.3909, lng: 76.9635 } },
  { id: 'karnal', name: 'Karnal', state: 'Haryana', population: '0.3M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 29.6857, lng: 76.9905 } },

  // Himachal Pradesh
  { id: 'shimla', name: 'Shimla', state: 'Himachal Pradesh', population: '0.2M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 31.1048, lng: 77.1734 } },
  { id: 'dharamshala', name: 'Dharamshala', state: 'Himachal Pradesh', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 32.2190, lng: 76.3234 } },
  { id: 'solan', name: 'Solan', state: 'Himachal Pradesh', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 30.9049, lng: 77.0960 } },
  { id: 'mandi', name: 'Mandi', state: 'Himachal Pradesh', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 31.7083, lng: 76.9312 } },
  { id: 'kullu', name: 'Kullu', state: 'Himachal Pradesh', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 31.9583, lng: 77.1083 } },

  // Jharkhand
  { id: 'ranchi', name: 'Ranchi', state: 'Jharkhand', population: '1.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 23.3441, lng: 85.3096 } },
  { id: 'jamshedpur', name: 'Jamshedpur', state: 'Jharkhand', population: '1.3M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 22.8046, lng: 86.2029 } },
  { id: 'dhanbad', name: 'Dhanbad', state: 'Jharkhand', population: '1.2M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 23.7957, lng: 86.4304 } },
  { id: 'bokaro', name: 'Bokaro Steel City', state: 'Jharkhand', population: '0.6M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 23.6693, lng: 86.1511 } },
  { id: 'hazaribagh', name: 'Hazaribagh', state: 'Jharkhand', population: '0.2M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 24.0000, lng: 85.3500 } },

  // Karnataka
  { id: 'bengaluru', name: 'Bengaluru', state: 'Karnataka', population: '12.3M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 12.9716, lng: 77.5946 } },
  { id: 'mysuru', name: 'Mysuru (Mysore)', state: 'Karnataka', population: '1.0M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 12.2958, lng: 76.6394 } },
  { id: 'mangaluru', name: 'Mangaluru (Mangalore)', state: 'Karnataka', population: '0.6M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 12.9141, lng: 74.8560 } },
  { id: 'hubli', name: 'Hubli-Dharwad', state: 'Karnataka', population: '0.9M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 15.3647, lng: 75.1240 } },
  { id: 'belagavi', name: 'Belagavi (Belgaum)', state: 'Karnataka', population: '0.6M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 15.8497, lng: 74.4977 } },

  // Kerala
  { id: 'thiruvananthapuram', name: 'Thiruvananthapuram', state: 'Kerala', population: '0.9M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 8.5241, lng: 76.9366 } },
  { id: 'kochi', name: 'Kochi (Cochin)', state: 'Kerala', population: '0.7M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 9.9312, lng: 76.2673 } },
  { id: 'kozhikode', name: 'Kozhikode (Calicut)', state: 'Kerala', population: '0.6M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 11.2588, lng: 75.7804 } },
  { id: 'kollam', name: 'Kollam', state: 'Kerala', population: '0.4M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 8.8932, lng: 76.6141 } },
  { id: 'thrissur', name: 'Thrissur', state: 'Kerala', population: '0.4M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 10.5276, lng: 76.2144 } },

  // Madhya Pradesh
  { id: 'bhopal', name: 'Bhopal', state: 'Madhya Pradesh', population: '1.8M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 23.2599, lng: 77.4126 } },
  { id: 'indore', name: 'Indore', state: 'Madhya Pradesh', population: '2.0M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 22.7196, lng: 75.8577 } },
  { id: 'gwalior', name: 'Gwalior', state: 'Madhya Pradesh', population: '1.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 26.2183, lng: 78.1828 } },
  { id: 'jabalpur', name: 'Jabalpur', state: 'Madhya Pradesh', population: '1.2M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 23.1815, lng: 79.9864 } },
  { id: 'ujjain', name: 'Ujjain', state: 'Madhya Pradesh', population: '0.5M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 23.1765, lng: 75.7885 } },

  // Maharashtra
  { id: 'mumbai', name: 'Mumbai', state: 'Maharashtra', population: '20.4M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 19.0760, lng: 72.8777 } },
  { id: 'pune', name: 'Pune', state: 'Maharashtra', population: '6.6M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 18.5204, lng: 73.8567 } },
  { id: 'nagpur', name: 'Nagpur', state: 'Maharashtra', population: '2.9M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 21.1458, lng: 79.0882 } },
  { id: 'nashik', name: 'Nashik', state: 'Maharashtra', population: '1.5M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 19.9975, lng: 73.7898 } },
  { id: 'aurangabad', name: 'Aurangabad', state: 'Maharashtra', population: '1.2M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 19.8762, lng: 75.3433 } },
  { id: 'thane', name: 'Thane', state: 'Maharashtra', population: '1.8M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 19.2183, lng: 72.9781 } },

  // Manipur
  { id: 'imphal', name: 'Imphal', state: 'Manipur', population: '0.3M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 24.8170, lng: 93.9368 } },
  { id: 'thoubal', name: 'Thoubal', state: 'Manipur', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 24.6333, lng: 94.0167 } },

  // Meghalaya
  { id: 'shillong', name: 'Shillong', state: 'Meghalaya', population: '0.3M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 25.5788, lng: 91.8933 } },
  { id: 'tura', name: 'Tura', state: 'Meghalaya', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 25.5140, lng: 90.2020 } },

  // Mizoram
  { id: 'aizawl', name: 'Aizawl', state: 'Mizoram', population: '0.3M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 23.7307, lng: 92.7173 } },
  { id: 'lunglei', name: 'Lunglei', state: 'Mizoram', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 22.8833, lng: 92.7333 } },

  // Nagaland
  { id: 'kohima', name: 'Kohima', state: 'Nagaland', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 25.6667, lng: 94.1167 } },
  { id: 'dimapur', name: 'Dimapur', state: 'Nagaland', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 25.9000, lng: 93.7333 } },

  // Odisha
  { id: 'bhubaneswar', name: 'Bhubaneswar', state: 'Odisha', population: '1.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 20.2961, lng: 85.8245 } },
  { id: 'cuttack', name: 'Cuttack', state: 'Odisha', population: '0.6M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 20.4625, lng: 85.8830 } },
  { id: 'rourkela', name: 'Rourkela', state: 'Odisha', population: '0.5M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 22.2492, lng: 84.8828 } },
  { id: 'sambalpur', name: 'Sambalpur', state: 'Odisha', population: '0.3M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 21.4704, lng: 83.9701 } },
  { id: 'berhampur', name: 'Berhampur', state: 'Odisha', population: '0.3M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 19.3149, lng: 84.7941 } },

  // Punjab
  { id: 'amritsar', name: 'Amritsar', state: 'Punjab', population: '1.2M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 31.6340, lng: 74.8723 } },
  { id: 'ludhiana', name: 'Ludhiana', state: 'Punjab', population: '1.6M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 30.9010, lng: 75.8573 } },
  { id: 'jalandhar', name: 'Jalandhar', state: 'Punjab', population: '0.9M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 31.3260, lng: 75.5762 } },
  { id: 'patiala', name: 'Patiala', state: 'Punjab', population: '0.4M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 30.3398, lng: 76.3869 } },
  { id: 'bathinda', name: 'Bathinda', state: 'Punjab', population: '0.3M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 30.2070, lng: 74.9455 } },

  // Rajasthan
  { id: 'jaipur', name: 'Jaipur', state: 'Rajasthan', population: '3.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 26.9124, lng: 75.7873 } },
  { id: 'jodhpur', name: 'Jodhpur', state: 'Rajasthan', population: '1.0M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 26.2389, lng: 73.0243 } },
  { id: 'udaipur', name: 'Udaipur', state: 'Rajasthan', population: '0.6M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 24.5854, lng: 73.7125 } },
  { id: 'kota', name: 'Kota', state: 'Rajasthan', population: '1.0M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 25.2138, lng: 75.8648 } },
  { id: 'ajmer', name: 'Ajmer', state: 'Rajasthan', population: '0.5M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 26.4499, lng: 74.6399 } },

  // Sikkim
  { id: 'gangtok', name: 'Gangtok', state: 'Sikkim', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 27.3389, lng: 88.6065 } },
  { id: 'namchi', name: 'Namchi', state: 'Sikkim', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 27.1667, lng: 88.3500 } },

  // Tamil Nadu
  { id: 'chennai', name: 'Chennai', state: 'Tamil Nadu', population: '10.9M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 13.0827, lng: 80.2707 } },
  { id: 'coimbatore', name: 'Coimbatore', state: 'Tamil Nadu', population: '2.0M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 11.0168, lng: 76.9558 } },
  { id: 'madurai', name: 'Madurai', state: 'Tamil Nadu', population: '1.5M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 9.9252, lng: 78.1198 } },
  { id: 'tiruchirappalli', name: 'Tiruchirappalli (Trichy)', state: 'Tamil Nadu', population: '0.9M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 10.7905, lng: 78.7047 } },
  { id: 'salem', name: 'Salem', state: 'Tamil Nadu', population: '0.8M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 11.6643, lng: 78.1460 } },

  // Tripura
  { id: 'agartala', name: 'Agartala', state: 'Tripura', population: '0.4M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 23.8315, lng: 91.2868 } },
  { id: 'udaipur-tripura', name: 'Udaipur', state: 'Tripura', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 23.5333, lng: 91.4833 } },

  // Uttar Pradesh
  { id: 'lucknow', name: 'Lucknow', state: 'Uttar Pradesh', population: '3.4M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 26.8467, lng: 80.9462 } },
  { id: 'kanpur', name: 'Kanpur', state: 'Uttar Pradesh', population: '3.0M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 26.4499, lng: 80.3319 } },
  { id: 'varanasi', name: 'Varanasi', state: 'Uttar Pradesh', population: '1.2M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 25.3176, lng: 82.9739 } },
  { id: 'agra', name: 'Agra', state: 'Uttar Pradesh', population: '1.6M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 27.1767, lng: 78.0081 } },
  { id: 'allahabad', name: 'Allahabad (Prayagraj)', state: 'Uttar Pradesh', population: '1.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 25.4358, lng: 81.8463 } },

  // Uttarakhand
  { id: 'dehradun', name: 'Dehradun', state: 'Uttarakhand', population: '0.6M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 30.3165, lng: 78.0322 } },
  { id: 'haridwar', name: 'Haridwar', state: 'Uttarakhand', population: '0.3M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 29.9457, lng: 78.1642 } },
  { id: 'haldwani', name: 'Haldwani', state: 'Uttarakhand', population: '0.2M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 29.2208, lng: 79.5286 } },
  { id: 'rishikesh', name: 'Rishikesh', state: 'Uttarakhand', population: '0.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 30.0869, lng: 78.2676 } },

  // West Bengal
  { id: 'kolkata', name: 'Kolkata', state: 'West Bengal', population: '14.8M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 22.5726, lng: 88.3639 } },
  { id: 'siliguri', name: 'Siliguri', state: 'West Bengal', population: '0.7M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 26.7271, lng: 88.3953 } },
  { id: 'durgapur', name: 'Durgapur', state: 'West Bengal', population: '0.6M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 23.5204, lng: 87.3119 } },
  { id: 'asansol', name: 'Asansol', state: 'West Bengal', population: '0.5M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 23.6889, lng: 86.9661 } },
  { id: 'howrah', name: 'Howrah', state: 'West Bengal', population: '1.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 22.5958, lng: 88.2636 } },

  // Jammu and Kashmir (Union Territory)
  { id: 'srinagar', name: 'Srinagar', state: 'Jammu and Kashmir', population: '1.2M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 34.0837, lng: 74.7973 } },
  { id: 'jammu', name: 'Jammu', state: 'Jammu and Kashmir', population: '0.6M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 32.7266, lng: 74.8570 } },
  { id: 'anantnag', name: 'Anantnag', state: 'Jammu and Kashmir', population: '0.2M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 33.7311, lng: 75.1316 } },

  // Telangana
  { id: 'hyderabad', name: 'Hyderabad', state: 'Telangana', population: '10.1M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 17.3850, lng: 78.4867 } },
  { id: 'warangal', name: 'Warangal', state: 'Telangana', population: '0.8M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 17.9689, lng: 79.5941 } },
  { id: 'nizamabad', name: 'Nizamabad', state: 'Telangana', population: '0.3M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 18.6725, lng: 78.0941 } },

  // Delhi (National Capital Territory)
  { id: 'delhi', name: 'Delhi', state: 'Delhi', population: '20.9M', timezone: 'IST (UTC+5:30)', coordinates: { lat: 28.7041, lng: 77.1025 } }
];

interface CitySelectorProps {
  selectedCity: City;
  onCityChange: (city: City) => void;
}

export default function CitySelector({ selectedCity, onCityChange }: CitySelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCities = indianCities.filter(city =>
    city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    city.state.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Group cities by state for better organization
  const citiesByState = filteredCities.reduce((acc, city) => {
    if (!acc[city.state]) {
      acc[city.state] = [];
    }
    acc[city.state].push(city);
    return acc;
  }, {} as Record<string, City[]>);

  const stateNames = Object.keys(citiesByState);

  const handleCitySelect = (city: City) => {
    onCityChange(city);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div className="relative">
      {/* City Selector Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-3 bg-white/20 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/30 hover:bg-white/30 transition-all duration-300 group min-w-[200px]"
      >
        <div className="flex items-center space-x-3 flex-1">
          <MapPin className="h-5 w-5 text-white group-hover:scale-110 transition-transform duration-300" />
          <div className="text-left">
            <div className="text-white font-semibold text-sm">{selectedCity.name}</div>
            <div className="text-blue-100 text-xs">{selectedCity.state}</div>
          </div>
        </div>
        <ChevronDown className={`h-4 w-4 text-white transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 max-h-96 overflow-hidden">
          {/* Search Bar */}
          <div className="p-4 border-b border-gray-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search cities or states (e.g., Mumbai, Maharashtra, Delhi)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                autoFocus
              />
            </div>
            {/* Quick Stats */}
            <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
              <span>🔍 {searchTerm ? `${filteredCities.length} results` : `${indianCities.length} total cities`}</span>
              <span>🏛️ {stateNames.length} states/UTs</span>
            </div>
          </div>

          {/* Cities List */}
          <div className="max-h-80 overflow-y-auto custom-scrollbar">
            {filteredCities.length > 0 ? (
              stateNames.map((stateName) => (
                <div key={stateName}>
                  {/* State Header */}
                  <div className="px-4 py-2 bg-gray-100 text-sm font-semibold text-gray-700 border-b border-gray-200">
                    {stateName} ({citiesByState[stateName].length} cities)
                  </div>
                  {/* Cities in this state */}
                  {citiesByState[stateName].map((city) => (
                    <button
                      key={city.id}
                      onClick={() => handleCitySelect(city)}
                      className={`w-full p-4 text-left hover:bg-gray-50 transition-colors duration-200 border-b border-gray-100 last:border-b-0 ${
                        selectedCity.id === city.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="font-semibold text-gray-900">{city.name}</div>
                          <div className="text-sm text-gray-600">{city.state}</div>
                          <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
                            <span>👥 {city.population}</span>
                            <span>🕐 {city.timezone}</span>
                          </div>
                        </div>
                        {selectedCity.id === city.id && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              ))
            ) : (
              <div className="p-4 text-center text-gray-500">
                <Globe className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                <p>No cities found</p>
                <p className="text-sm">Try a different search term</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-3 bg-gray-50 border-t border-gray-100 text-center">
            <div className="text-xs text-gray-500">
              🇮🇳 {indianCities.length} Indian cities available • {filteredCities.length} filtered
            </div>
          </div>
        </div>
      )}

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
