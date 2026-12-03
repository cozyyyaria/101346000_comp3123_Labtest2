import { iconUrl } from '../api/weatherApi';
import { capitalize, formatDayName, formatLongDate, round, themeForCondition } from '../utils/format';

// Left gradient card: day, date, location, icon, big temperature and condition.
export default function CurrentWeatherCard({ weather }) {
  const { name, sys, dt, timezone, main } = weather;
  const condition = weather.weather[0];
  const theme = themeForCondition(condition.id, condition.icon);

  return (
    <section className={`current-card theme-${theme}`} aria-label={`Current weather in ${name}`}>
      <div>
        <h2 className="day">{formatDayName(dt, timezone)}</h2>
        <p className="date">{formatLongDate(dt, timezone)}</p>
        <p className="location">
          <span aria-hidden="true">📍</span> {name}, {sys.country}
        </p>
      </div>

      <div>
        <img className="current-icon" src={iconUrl(condition.icon)} alt={condition.description} />
        <p className="temp">{round(main.temp)}°C</p>
        <p className="condition">{capitalize(condition.description)}</p>
      </div>
    </section>
  );
}
