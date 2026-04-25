import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.weatherapi.com/v1';

export type WeatherData = {
  location: {
    name: string;
    region: string;
    country: string;
  };
  current: {
    temp_c: number;
    condition: {
      text: string;
      code: number;
    };
    humidity: number;
    is_day: number;
  };
  forecast: {
    forecastday: Array<{
      date: string;
      day: {
        maxtemp_c: number;
        mintemp_c: number;
        condition: { text: string; code: number; }
      }
    }>
  }
};

export const fetchWeather = async (query: string): Promise<WeatherData> => {
  if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
      throw new Error("Missing WeatherAPI Key - Please update .env");
  }
  const response = await axios.get(`${BASE_URL}/forecast.json`, {
    params: {
      key: API_KEY,
      q: query,
      days: 3,
      aqi: 'no',
      alerts: 'no'
    }
  });
  return response.data;
};

export const getUserLocation = (): Promise<string> => {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve('London');
    } else {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve(`${position.coords.latitude},${position.coords.longitude}`);
        },
        () => {
          resolve('London');
        }
      );
    }
  });
};
