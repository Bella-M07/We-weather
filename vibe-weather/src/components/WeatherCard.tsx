import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Sun, CloudRain, Wind, Droplets } from 'lucide-react';
import type { WeatherData } from '../utils/weather';

interface WeatherCardProps {
  data: WeatherData;
  vibeColor: string;
}

const getWeatherIcon = (code: number, color: string) => {
  const shadow = `drop-shadow(0 0 10px ${color})`;
  if (code === 1000) return <Sun size={48} style={{ filter: shadow }} className="text-white" />;
  if (code < 1010) return <Cloud size={48} style={{ filter: shadow }} className="text-white" />;
  if (code > 1030) return <CloudRain size={48} style={{ filter: shadow }} className="text-white" />;
  return <Cloud size={48} style={{ filter: shadow }} className="text-white" />;
};

const getSmallWeatherIcon = (code: number, color: string) => {
  const shadow = `drop-shadow(0 0 10px ${color})`;
  if (code === 1000) return <Sun size={24} style={{ filter: shadow }} className="text-white" />;
  if (code < 1010) return <Cloud size={24} style={{ filter: shadow }} className="text-white" />;
  if (code > 1030) return <CloudRain size={24} style={{ filter: shadow }} className="text-white" />;
  return <Cloud size={24} style={{ filter: shadow }} className="text-white" />;
};

export const WeatherCard: React.FC<WeatherCardProps> = ({ data, vibeColor }) => {
  const current = data.current;
  const forecast = data.forecast.forecastday;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative w-full max-w-md p-8 overflow-hidden rounded-[2rem] bg-white/5 backdrop-blur-[20px] backdrop-saturate-[180%] border border-white/20 shadow-2xl"
      style={{
        filter: 'url(#liquid-glass)',
        boxShadow: `0 8px 32px rgba(0, 0, 0, 0.2), inset 0 0 0 1px rgba(255, 255, 255, 0.1)`
      }}
    >
      <div className="flex justify-between items-start mb-12">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">{data.location.name}</h2>
          <p className="text-white/60 text-sm tracking-wide uppercase mt-1">{data.location.region}</p>
        </div>
        <div className="flex flex-col items-end">
          {getWeatherIcon(current.condition.code, vibeColor)}
          <span className="mt-3 text-sm font-medium tracking-wide">{current.condition.text}</span>
        </div>
      </div>

      <div className="mb-12">
        <h1 className="text-[7rem] leading-none font-bold tracking-tighter" style={{ textShadow: `0 10px 30px ${vibeColor}80` }}>
          {Math.round(current.temp_c)}°
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-10">
        <div className="flex items-center gap-3 text-white/90 bg-white/10 p-3 rounded-2xl backdrop-blur-md">
          <Droplets size={18} />
          <span className="text-sm font-medium">{current.humidity}%</span>
        </div>
        <div className="flex items-center gap-3 text-white/90 bg-white/10 p-3 rounded-2xl backdrop-blur-md">
          <Wind size={18} />
          <span className="text-sm font-medium">Feels {Math.round(current.temp_c)}°</span>
        </div>
      </div>

      <div className="pt-6 border-t border-white/10">
        <div className="flex justify-between text-sm">
          {forecast.map((day, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2">
              <span className="text-white/60 font-medium text-xs uppercase tracking-wider">
                {idx === 0 ? 'Today' : new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
              </span>
              {getSmallWeatherIcon(day.day.condition.code, vibeColor)}
              <span className="font-semibold text-white/90">
                {Math.round(day.day.mintemp_c)}° <span className="opacity-40 font-normal">/</span> {Math.round(day.day.maxtemp_c)}°
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
