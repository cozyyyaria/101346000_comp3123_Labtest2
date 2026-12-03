import { formatTime, round, toKmh, windDirection } from '../utils/format';

// Stats list on the right panel. Receives the API response as a prop.
export default function WeatherDetails({ weather }) {
  const { main, wind, visibility, clouds, sys, timezone, coord } = weather;

  const rows = [
    ['Feels like', `${round(main.feels_like)} °C`],
    ['Humidity', `${main.humidity} %`],
    ['Wind', `${toKmh(wind.speed)} km/h ${windDirection(wind.deg)}`],
    ['Air pressure', `${main.pressure} mb`],
    ['Max temp', `${round(main.temp_max)} °C`],
    ['Min temp', `${round(main.temp_min)} °C`],
    ['Cloud cover', `${clouds.all} %`],
    ['Visibility', `${(visibility / 1000).toFixed(1)} km`],
    ['Sunrise', formatTime(sys.sunrise, timezone)],
    ['Sunset', formatTime(sys.sunset, timezone)],
    ['Sea level', main.sea_level ? `${main.sea_level} hPa` : '—'],
    ['Coordinates', `${coord.lat.toFixed(2)}, ${coord.lon.toFixed(2)}`],
  ];

  return (
    <dl className="details">
      {rows.map(([label, value]) => (
        <div className="detail-row" key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
