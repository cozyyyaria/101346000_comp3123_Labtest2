import { useState } from 'react';

// Controlled input. The parent passes `onSearch` down as a prop.
export default function SearchBar({ onSearch, loading }) {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) onSearch(city);
  };

  return (
    <form className="search" onSubmit={handleSubmit} role="search">
      <label htmlFor="city" className="sr-only">City name</label>
      <input
        id="city"
        type="text"
        placeholder="Search a city, e.g. Toronto or Paris, FR"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        autoComplete="off"
      />
      <button type="submit" disabled={loading || !city.trim()}>
        {loading ? 'Loading…' : 'Search'}
      </button>
    </form>
  );
}
