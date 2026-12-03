import axios from 'axios';

// Shared axios instance for every OpenWeatherMap call.
// HTTPS is required: Vercel serves the app over HTTPS and browsers block http requests from it.
const weatherClient = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
  timeout: 10000,
  params: {
    appid: import.meta.env.VITE_OWM_API_KEY,
    units: 'metric', // °C and m/s instead of Kelvin
  },
});

// Current weather: GET /weather?q={city}
export const getCurrentWeather = (city) =>
  weatherClient.get('/weather', { params: { q: city } }).then((res) => res.data);

// 5 day / 3 hour forecast (free tier): GET /forecast?q={city}
export const getForecast = (city) =>
  weatherClient.get('/forecast', { params: { q: city } }).then((res) => res.data);

// Weather icon from OpenWeatherMap, e.g. 10d -> https://openweathermap.org/img/wn/10d@2x.png
export const iconUrl = (code) => `https://openweathermap.org/img/wn/${code}@2x.png`;

// Turn axios errors into friendly messages.
export const friendlyError = (err) => {
  if (!import.meta.env.VITE_OWM_API_KEY) return 'Missing API key. Add VITE_OWM_API_KEY to your .env file.';
  const status = err?.response?.status;
  if (status === 404) return 'City not found. Check the spelling and try again.';
  if (status === 401) return 'Invalid API key. New keys can take up to 2 hours to activate.';
  if (status === 429) return 'Too many requests. Please wait a minute and try again.';
  if (!err?.response) return 'Network error. Check your internet connection.';
  return 'Something went wrong. Please try again.';
};
