import React, { useEffect, useState } from 'react';
import { fetchWeather, getUserLocation } from './utils/weather';
import type { WeatherData } from './utils/weather';
import { WeatherCard } from './components/WeatherCard';
import { WeatherScene } from './components/WeatherScene';
import { Search } from 'lucide-react';

const getVibeForCondition = (code: number, isDay: number, conditionText: string) => {
  const text = conditionText.toLowerCase();
  const isRain = text.includes('rain') || text.includes('drizzle');
  if (isRain && isDay) return 'SUNNY_RAIN';
  if (code === 1000 && isDay) return 'SUNNY';
  return 'DEFAULT';
};

const getVibeColor = (vibe: string) => {
  if (vibe === 'SUNNY') return '#00d2ff'; // Azure
  if (vibe === 'SUNNY_RAIN') return '#6270ea'; // Blend Azure/Cobalt
  return '#1523d7'; // Cobalt Base
}

function App() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [vibe, setVibe] = useState('DEFAULT');
  const [searchQuery, setSearchQuery] = useState('');

  const loadWeather = async (locationQuery?: string) => {
    setLoading(true);
    setError(null);
    try {
      const query = locationQuery || await getUserLocation();
      const weatherData = await fetchWeather(query);
      setData(weatherData);
      setVibe(getVibeForCondition(weatherData.current.condition.code, weatherData.current.is_day, weatherData.current.condition.text));
    } catch (err: any) {
      setError(err.message || 'Failed to fetch weather');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWeather();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      loadWeather(searchQuery);
      setSearchQuery('');
    }
  };

  const isDay = data?.current.is_day ?? 1;
  const conditionText = data?.current.condition.text ?? '';

  return (
    <div className="relative flex items-center justify-center min-h-screen font-sans text-white bg-[#232526] overflow-hidden">
      
      <WeatherScene vibe={vibe} isDay={isDay} conditionText={conditionText} />

      <svg className="hidden">
        <filter id="liquid-glass">
            <feTurbulence 
                type="fractalNoise" 
                baseFrequency="0.01 0.01" 
                numOctaves="2" 
                result="noise" 
            />
            <feDisplacementMap 
                in="SourceGraphic" 
                in2="noise" 
                scale="8" 
                xChannelSelector="R" 
                yChannelSelector="G" 
            />
        </filter>
      </svg>

      <div className="flex flex-col items-center w-full px-4 z-10 pointer-events-auto">
        <form onSubmit={handleSearch} className="w-full max-w-md mb-8 relative group">
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search city, zip, or coordinates..." 
            className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-white/50 rounded-2xl py-3 px-5 pr-12 outline-none focus:border-white/40 focus:bg-white/20 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.1)]"
          />
          <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-2">
            <Search size={18} />
          </button>
        </form>

        {loading && (
          <div className="flex flex-col items-center mt-10">
            <div className="w-12 h-12 mb-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
            <p className="text-white/60 tracking-widest uppercase text-sm">Syncing vibes...</p>
          </div>
        )}

        {error && (
          <div className="p-8 bg-red-500/10 backdrop-blur-xl rounded-3xl border border-red-500/30 max-w-md text-center w-full">
            <h2 className="text-2xl font-semibold mb-3 text-red-200">Vibe Check Failed</h2>
            <p className="text-white/80">{error}</p>
          </div>
        )}

        {data && !loading && !error && (
          <WeatherCard data={data} vibeColor={getVibeColor(vibe)} />
        )}
      </div>
    </div>
  );
}

export default App;
