import React from 'react';
import { motion } from 'framer-motion';

interface WeatherSceneProps {
  vibe: string;
  isDay: number;
  conditionText: string;
}

export const WeatherScene: React.FC<WeatherSceneProps> = ({ vibe, conditionText }) => {
  let backgroundStyle = '';

  if (vibe === 'SUNNY_RAIN') {
    // Sunny + Rain: Blend Azure into Cobalt
    backgroundStyle = 'linear-gradient(135deg, #00d2ff 0%, #1523d7 100%)';
  } else if (vibe === 'SUNNY') {
    // Sunny/Clear: Bright Azure
    backgroundStyle = 'linear-gradient(135deg, #00d2ff 0%, #1a9bdc 100%)';
  } else {
    // Rainy/Night/Cloudy: Base Cobalt
    backgroundStyle = 'linear-gradient(135deg, #1523d7 0%, #0a0f4f 100%)';
  }

  const text = conditionText.toLowerCase();
  const isRainy = text.includes('rain') || text.includes('drizzle');
  const isCloudy = text.includes('cloud') || text.includes('overcast');

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none" style={{ background: backgroundStyle, zIndex: 0 }}>
      {/* Sun Rays */}
      {vibe.includes('SUNNY') && (
        <motion.div 
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 150, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-[-50%] w-[200%] h-[200%]"
          style={{
            background: 'conic-gradient(from 0deg, transparent 0deg 30deg, rgba(255,255,255,0.4) 30deg 60deg, transparent 60deg 90deg, rgba(255,255,255,0.4) 90deg 120deg, transparent 120deg 150deg, rgba(255,255,255,0.4) 150deg 180deg, transparent 180deg 210deg, rgba(255,255,255,0.4) 210deg 240deg, transparent 240deg 270deg, rgba(255,255,255,0.4) 270deg 300deg, transparent 300deg 330deg, rgba(255,255,255,0.4) 330deg 360deg)',
            mixBlendMode: 'overlay',
            transformOrigin: 'center center'
          }}
        />
      )}

      {/* Clouds */}
      {isCloudy && (
        <>
          <motion.div
            animate={{ x: ['-20%', '10%', '-20%'], y: [0, -50, 0] }}
            transition={{ duration: 40, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[10%] left-[10%] w-[40rem] h-[30rem] bg-white/10 rounded-full blur-[100px]"
          />
          <motion.div
            animate={{ x: ['10%', '-30%', '10%'], y: [50, 100, 50] }}
            transition={{ duration: 50, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-[20%] right-[10%] w-[50rem] h-[40rem] bg-white/5 rounded-full blur-[100px]"
          />
        </>
      )}

      {/* Rain Lines */}
      {isRainy && (
        <div className="absolute inset-0 w-full h-full rain-bg" />
      )}
    </div>
  );
};
