export type WeatherData = {
  temp: number;
  description: string;
  humidity: number;
  windSpeed: number;
  icon: string;
};

export async function fetchWeather(city: string, apiKey: string): Promise<WeatherData | null> {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`
    );
    if (!res.ok) return null;
    const data = await res.json();
    const weather = data.weather && data.weather[0] ? data.weather[0] : null;
    return {
      temp: data.main?.temp ?? 0,
      description: weather?.description ?? '',
      humidity: data.main?.humidity ?? 0,
      windSpeed: data.wind?.speed ?? 0,
      icon: weather?.icon ? `https://openweathermap.org/img/wn/${weather.icon}@2x.png` : '',
    };
  } catch (e) {
    console.error('fetchWeather error', e);
    return null;
  }
}
