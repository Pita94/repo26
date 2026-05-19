import React, { useEffect, useState } from 'react';
import { WeatherData } from '../services/weather';

type Props = {
  city: string;
  data: WeatherData | null;
};

const cityImages: Record<string, string> = {
  London: '/city-images/london.jpg',
  Paris: '/city-images/paris.jpg',
  Rome: '/city-images/rome.jpg',
  Berlin: '/city-images/berlin.jpg',
  Madrid: '/city-images/madrid.jpg',
  Amsterdam: '/city-images/amsterdam.jpg',
  Vienna: '/city-images/vienna.jpg',
  Prague: '/city-images/prague.jpg',
};

const cityTimeZones: Record<string, string> = {
  London: 'Europe/London',
  Paris: 'Europe/Paris',
  Rome: 'Europe/Rome',
  Berlin: 'Europe/Berlin',
  Madrid: 'Europe/Madrid',
  Amsterdam: 'Europe/Amsterdam',
  Vienna: 'Europe/Vienna',
  Prague: 'Europe/Prague',
};

function formatCityTime(city: string): string {
  const timeZone = cityTimeZones[city] ?? 'Europe/Rome';
  return new Intl.DateTimeFormat('it-IT', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone,
  }).format(new Date());
}

export default function WeatherCard({ city, data }: Props) {
  const [cityTime, setCityTime] = useState(() => formatCityTime(city));
  const bgUrl = cityImages[city] ?? `https://source.unsplash.com/1600x900/?${encodeURIComponent(city)}`;


  useEffect(() => {
    const timer = window.setInterval(() => {
      setCityTime(formatCityTime(city));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [city]);

  return (
    <div className="group relative overflow-hidden rounded-3xl shadow-lg" aria-label={`Immagine di ${city}`}>
      {/* Background image */}
      <div
        className="absolute inset-0 bg-center bg-cover"
        style={{ backgroundImage: `url(${bgUrl})` }}
        aria-hidden="true"
      />

      {/* Dark overlay for accessible contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/45 to-transparent" aria-hidden="true" />

      <div className="relative p-8 text-white min-h-[360px] z-10">
        <div className="mb-8">
          <h3 className="text-3xl font-light tracking-tight drop-shadow-lg">{city}</h3>
          <p className="text-white text-sm mt-1 drop-shadow-sm">
            Ora <span className="font-semibold">{cityTime}</span>
          </p>
        </div>

        {data ? (
          <>
            <div className="mb-8">
              <div className="flex items-start">
                {(() => {
                  if (!data?.icon) return null;
                  const desc = String(data.description || '').toLowerCase();
                  const isSunny = desc.includes('clear') || String(data.icon).includes('01');
                  const iconSrc = isSunny ? '/icons/sun-orange.svg' : data.icon;
                  const alt = isSunny ? `Sole (${city})` : data.description || `${city} icon`;
                  return <img src={iconSrc} alt={alt} className="w-24 h-24 mr-4" />;
                })()}
                <div>
                  <div className="text-7xl font-thin text-white drop-shadow-lg">{Math.round(data.temp)}°</div>
                  <div className="text-xl font-light capitalize text-white/90 mt-2 drop-shadow-sm">
                    {data.description}
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute inset-0 z-20 flex flex-col justify-center p-6 space-y-4 bg-slate-950/85 opacity-0 pointer-events-none transition duration-300 group-hover:opacity-100 group-hover:pointer-events-auto">
              <div className="w-full rounded-3xl bg-white/15 border border-white/20 p-5">
                <p className="text-blue-100 text-sm">Umidità</p>
                <p className="text-3xl font-semibold text-white">{data.humidity}%</p>
              </div>
              <div className="w-full rounded-3xl bg-white/15 border border-white/20 p-5">
                <p className="text-blue-100 text-sm">Vento</p>
                <p className="text-3xl font-semibold text-white">{data.windSpeed} m/s</p>
              </div>
              <div className="w-full rounded-3xl bg-white/15 border border-white/20 p-5">
                <p className="text-blue-100 text-sm">Sensazione</p>
                <p className="text-3xl font-semibold text-white">{Math.round(data.temp - 2)}°</p>
              </div>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-48">
            <div className="text-center">
              <div className="animate-spin mb-4">
                <div className="w-12 h-12 border-4 border-blue-200 border-t-white rounded-full"></div>
              </div>
              <p className="text-blue-100">Caricamento meteo...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
