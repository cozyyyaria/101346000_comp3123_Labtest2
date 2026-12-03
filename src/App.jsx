import { useEffect, useState } from 'react';
import useWeather from './hooks/useWeather';
import SearchBar from './components/SearchBar';
import CurrentWeatherCard from './components/CurrentWeatherCard';
import WeatherDetails from './components/WeatherDetails';
import ForecastList from './components/ForecastList';
import ThemeToggle from './components/ThemeToggle';
import ErrorBoundary from './components/ErrorBoundary';

const DEFAULT_CITY = 'Toronto';

export default function App() {
  const { weather, forecast, loading, error, searchCity } = useWeather(DEFAULT_CITY);

  // Theme is kept in state and saved so it survives a refresh.
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Update the browser tab title when the city changes.
  useEffect(() => {
    if (weather) document.title = `${Math.round(weather.main.temp)}°C ${weather.name} | Weather Forecast`;
  }, [weather]);

  return (
    <div className="page">
      <header className="header">
        <h1>
          Weather <strong>Forecast</strong>
        </h1>
        <ThemeToggle theme={theme} onToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      </header>

      <SearchBar onSearch={searchCity} loading={loading} />

      {error && (
        <div className="message error" role="alert">
          {error}
        </div>
      )}

      {loading && !weather && (
        <div className="message" aria-live="polite">
          <span className="spinner" aria-hidden="true" /> Loading weather…
        </div>
      )}

      {weather && (
        <ErrorBoundary>
          <main className={`weather ${loading ? 'is-loading' : ''}`}>
            <CurrentWeatherCard weather={weather} />
            <section className="panel">
              <WeatherDetails weather={weather} />
              <ForecastList days={forecast} timezone={weather.timezone} />
            </section>
          </main>
        </ErrorBoundary>
      )}

      <footer className="footer">
        Data from <a href="https://openweathermap.org/" target="_blank" rel="noreferrer">OpenWeatherMap</a> · Ariana Cruz · 101346000
      </footer>
    </div>
  );
}
