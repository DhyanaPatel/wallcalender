'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import Image from 'next/image';

interface HeroImageProps {
  currentMonth: Date;
}

// Local images for each month (stored in /public/calendar-images/)
const MONTH_IMAGES: Record<number, { url: string; theme: string }> = {
  0: { // January
    url: '/calendar-images/01-january.jpg',
    theme: 'New Beginnings',
  },
  1: { // February
    url: '/calendar-images/02-february.webp',
    theme: 'Strength & Power',
  },
  2: { // March
    url: '/calendar-images/03-march.jpg',
    theme: 'Game On',
  },
  3: { // April
    url: '/calendar-images/04-april.jpg',
    theme: 'Champions',
  },
  4: { // May
    url: '/calendar-images/05-may.jpeg',
    theme: 'Victory',
  },
  5: { // June
    url: '/calendar-images/06-june.jpeg',
    theme: 'Legends',
  },
  6: { // July
    url: '/calendar-images/07-july.jpeg',
    theme: 'Excellence',
  },
  7: { // August
    url: '/calendar-images/08-august.jpeg',
    theme: 'Peak Performance',
  },
  8: { // September
    url: '/calendar-images/09-september.jpeg',
    theme: 'Dedication',
  },
  9: { // October
    url: '/calendar-images/10-october.webp',
    theme: 'Smash It',
  },
  10: { // November
    url: '/calendar-images/11-november.avif',
    theme: 'Greatness',
  },
  11: { // December
    url: '/calendar-images/12-december.webp',
    theme: 'Glory',
  },
};

// Fallback gradient colors for each month
const MONTH_GRADIENTS: Record<number, string> = {
  0: 'from-slate-400 via-blue-300 to-indigo-400',
  1: 'from-pink-400 via-rose-300 to-red-400',
  2: 'from-green-400 via-emerald-300 to-teal-400',
  3: 'from-pink-300 via-rose-200 to-pink-400',
  4: 'from-yellow-400 via-lime-300 to-green-400',
  5: 'from-cyan-400 via-blue-300 to-sky-400',
  6: 'from-amber-400 via-yellow-300 to-orange-400',
  7: 'from-orange-400 via-amber-300 to-yellow-400',
  8: 'from-orange-500 via-amber-400 to-yellow-500',
  9: 'from-orange-600 via-red-500 to-amber-500',
  10: 'from-amber-700 via-orange-600 to-yellow-600',
  11: 'from-blue-500 via-indigo-400 to-purple-500',
};

export default function HeroImage({ currentMonth }: HeroImageProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const monthIndex = currentMonth.getMonth();
  const monthData = MONTH_IMAGES[monthIndex];
  const gradient = MONTH_GRADIENTS[monthIndex];
  const monthName = format(currentMonth, 'MMMM');
  const year = format(currentMonth, 'yyyy');

  // Reset image state when month changes
  useEffect(() => {
    setImageLoaded(false);
    setImageError(false);
  }, [monthIndex]);

  return (
    <div className="relative w-full h-48 md:h-full md:min-h-[500px] overflow-hidden rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none">
      {/* Fallback Gradient Background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} transition-all duration-700 ease-in-out`}
      />

      {/* Local Photo */}
      {!imageError && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <Image
            src={monthData.url}
            alt={`${monthName} - ${monthData.theme}`}
            fill
            className="object-cover object-top"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            priority
            sizes="(max-width: 768px) 100vw, 450px"
          />
        </div>
      )}

      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/20" />

      {/* Month and Year Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-8 md:justify-center md:pb-0 text-white">
        <h2 className="text-5xl md:text-7xl font-light tracking-wide drop-shadow-lg transition-all duration-500">
          {monthName}
        </h2>
        <p className="text-xl md:text-2xl font-light opacity-90 mt-2 tracking-widest drop-shadow-md">
          {year}
        </p>
        {/* Theme subtitle */}
        <p className="text-sm md:text-base font-medium opacity-80 mt-4 tracking-wide drop-shadow-sm uppercase">
          {monthData.theme}
        </p>
      </div>

      {/* Calendar page fold effect */}
      <div className="absolute bottom-0 right-0 w-16 h-16 md:w-24 md:h-24">
        <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl from-black/30 to-transparent" />
        <div className="absolute bottom-0 right-0 w-0 h-0 border-l-[64px] md:border-l-[96px] border-t-[64px] md:border-t-[96px] border-l-transparent border-t-white/20" />
      </div>

      {/* Loading indicator */}
      {!imageLoaded && !imageError && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}
