import { iconUrl } from '../api/weatherApi';
import { formatDayName, round } from '../utils/format';

// One tile in the 5-day row. Data comes in through props.
export default function ForecastDay({ day, timezone }) {
  return (
    <li className="forecast-day">
      <img src={iconUrl(day.icon)} alt={day.description} />
      <span className="fd-name">{formatDayName(day.dt, timezone, 'short')}</span>
      <span className="fd-temp">
        {round(day.max)}° <small>{round(day.min)}°</small>
      </span>
    </li>
  );
}
