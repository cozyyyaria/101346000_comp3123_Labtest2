import ForecastDay from './ForecastDay';

export default function ForecastList({ days, timezone }) {
  if (!days.length) return null;
  return (
    <ul className="forecast" aria-label="5-day forecast">
      {days.map((day) => (
        <ForecastDay key={day.key} day={day} timezone={timezone} />
      ))}
    </ul>
  );
}
