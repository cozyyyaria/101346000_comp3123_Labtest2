// All times from OpenWeatherMap are UTC seconds; `timezone` is the city's offset in seconds.
// Shifting by the offset and reading UTC fields gives the city's local date/time.
const toCityDate = (unixSeconds, tzOffset) => new Date((unixSeconds + tzOffset) * 1000);

export const formatDayName = (unix, tz, style = 'long') =>
  toCityDate(unix, tz).toLocaleDateString('en-CA', { weekday: style, timeZone: 'UTC' });

export const formatLongDate = (unix, tz) =>
  toCityDate(unix, tz).toLocaleDateString('en-CA', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export const formatTime = (unix, tz) =>
  toCityDate(unix, tz).toLocaleTimeString('en-CA', { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' });

export const round = (n) => Math.round(n);

// m/s -> km/h
export const toKmh = (ms) => Math.round(ms * 3.6);

export const windDirection = (deg) => {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
};

export const capitalize = (s = '') => s.replace(/\b\w/g, (c) => c.toUpperCase());

/**
 * The free forecast gives 40 readings (every 3 hours for 5 days).
 * Group them by local day, and keep the high/low and the reading closest to noon for the icon.
 * Today is skipped so the row shows the next 5 days.
 */
export const groupForecastByDay = (list = [], tz = 0) => {
  const days = {};
  list.forEach((item) => {
    const d = toCityDate(item.dt, tz);
    const key = d.toISOString().slice(0, 10);
    const hour = d.getUTCHours();
    if (!days[key]) {
      days[key] = { key, dt: item.dt, min: item.main.temp_min, max: item.main.temp_max, noon: item, noonDiff: Math.abs(hour - 12) };
    } else {
      const day = days[key];
      day.min = Math.min(day.min, item.main.temp_min);
      day.max = Math.max(day.max, item.main.temp_max);
      if (Math.abs(hour - 12) < day.noonDiff) {
        day.noon = item;
        day.noonDiff = Math.abs(hour - 12);
      }
    }
  });

  const todayKey = toCityDate(Date.now() / 1000, tz).toISOString().slice(0, 10);
  return Object.values(days)
    .filter((d) => d.key !== todayKey)
    .slice(0, 5)
    .map((d) => ({
      key: d.key,
      dt: d.dt,
      min: d.min,
      max: d.max,
      icon: d.noon.weather[0].icon,
      description: d.noon.weather[0].description,
    }));
};

// Picks a card gradient from the condition ID group (see openweathermap.org/weather-conditions):
// 2xx Thunderstorm, 3xx Drizzle, 5xx Rain, 6xx Snow, 7xx Atmosphere (mist, fog...), 800 Clear, 80x Clouds.
// Icon codes ending in "n" are night-time.
export const themeForCondition = (id = 800, icon = '') => {
  if (icon.endsWith('n')) return 'night';
  if (id >= 200 && id < 300) return 'storm';
  if (id >= 300 && id < 600) return 'rain';
  if (id >= 600 && id < 700) return 'snow';
  if (id >= 700 && id < 800) return 'mist';
  if (id === 800) return 'clear';
  return 'clouds';
};
