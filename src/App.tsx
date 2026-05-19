import React, { useEffect, useState } from 'react';
import WeatherCard from './components/WeatherCard';
import { fetchWeather, WeatherData } from './services/weather';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

const cities = [
  'London',
  'Paris',
  'Rome',
  'Berlin',
  'Madrid',
  'Amsterdam',
  'Vienna',
  'Prague'
];

export default function App(): React.JSX.Element {
  const [dataMap, setDataMap] = useState<Record<string, WeatherData | null>>({});
  const apiKey = process.env.REACT_APP_OPENWEATHER_KEY || '';

  useEffect(() => {
    let mounted = true;

    async function load() {
      if (!apiKey) return;
      const next: Record<string, WeatherData | null> = {};
      await Promise.all(
        cities.map(async (c) => {
          const d = await fetchWeather(c, apiKey);
          next[c] = d;
        })
      );
      if (mounted) setDataMap(next);
    }

    load();
    const id = setInterval(load, 10 * 60 * 1000); // update every 10 minutes
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, [apiKey]);

  return (
    <div className="container">
      <header className="mb-6 text-center">
        <h1 className="text-5xl sm:text-6xl font-black bg-gradient-to-r from-red-500 via-orange-400 to-yellow-300 text-transparent bg-clip-text">
          European Cities Weather
        </h1>
      </header>

      {!apiKey && (
        <div className="bg-yellow-50 border-l-4 border-yellow-300 p-3 mb-4">Aggiungi la tua chiave API in .env (REACT_APP_OPENWEATHER_KEY)</div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cities.map((city) => (
          <React.Fragment key={city}>
            <WeatherCard city={city} data={dataMap[city] ?? null} />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
