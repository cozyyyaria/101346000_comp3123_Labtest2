# Weather Forecast – COMP3123 Lab Test 2

**Student:** Ariana Cruz · **Student ID:** 101346000
**Repository:** https://github.com/cozyyyaria/101346000_comp3123_labtest2
**Live app (Vercel):** https://101346000-comp3123-labtest2.vercel.app

A responsive React weather app that shows the current weather and a 5-day forecast for any city, using live data from the **OpenWeatherMap API**.

## Features
- **Search by city** (e.g. `Toronto`, `Paris, FR`); Toronto loads by default
- **Current weather card:** day, date, city and country, OpenWeatherMap icon, temperature (°C) and condition
- **Card colour changes with the weather** (clear, clouds, rain, snow, storm, mist, night), based on the OpenWeatherMap condition ID groups
- **Details panel:** feels like, humidity, wind speed and direction, air pressure, max/min temp, cloud cover, visibility, sunrise and sunset (in the city's own time zone), sea level and coordinates
- **5-day forecast row** with icons and high/low temperatures
- **Light/dark theme toggle** (saved in `localStorage`)
- **Friendly error messages** for unknown cities, a bad API key, rate limits and network errors, plus a loading state
- **Responsive** layout for desktop and mobile
- Google Font: **Montserrat**

## API used
**OpenWeatherMap** (free tier)

| Purpose | Endpoint |
|---|---|
| Current weather | `GET https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric` |
| 5-day / 3-hour forecast | `GET https://api.openweathermap.org/data/2.5/forecast?q={city}&appid={API_KEY}&units=metric` |
| Weather icons | `https://openweathermap.org/img/wn/{icon}@2x.png` (e.g. `10d`) |

`units=metric` returns °C instead of Kelvin. The 40 forecast readings (one every 3 hours) are grouped into days in `src/utils/format.js`.

## Technologies
React 19 (Vite) · Axios · RxJS · CSS (custom, with CSS variables for theming) · Vercel

## How the React requirements are met
| Requirement | Where |
|---|---|
| **State** (`useState`) | `useWeather.js` (weather, forecast, loading, error), `App.jsx` (theme), `SearchBar.jsx` (controlled input) |
| **Effects** (`useEffect`) | `useWeather.js` fetches Toronto on load and subscribes to the search stream; `App.jsx` applies the theme and updates the tab title |
| **Props** | `App` passes `weather` / `forecast` / `onSearch` down to `SearchBar`, `CurrentWeatherCard`, `WeatherDetails`, `ForecastList` → `ForecastDay` |
| **RxJS observables** | `useWeather.js`: a `Subject` of searches piped through `debounceTime`, `distinctUntilChanged`, `switchMap` (cancels older requests) and `forkJoin` (current weather and forecast in parallel), wrapping Axios promises with `from()` |
| **Class component and lifecycle** | `ErrorBoundary.jsx` uses `getDerivedStateFromError` and `componentDidCatch`; the hook's effect cleanup unsubscribes, like `componentWillUnmount` |
| **API calls** | Shared Axios instance in `src/api/weatherApi.js` |

## Project structure
```
src/
├── api/weatherApi.js          # axios instance, endpoints, icon URL, error messages
├── hooks/useWeather.js        # RxJS search stream + state
├── utils/format.js            # date/time, units, forecast grouping, theme by condition
├── components/
│   ├── SearchBar.jsx
│   ├── CurrentWeatherCard.jsx
│   ├── WeatherDetails.jsx
│   ├── ForecastList.jsx
│   ├── ForecastDay.jsx
│   ├── ThemeToggle.jsx
│   └── ErrorBoundary.jsx      # class component
├── App.jsx
├── main.jsx
└── index.css
```

## Setup and run locally
1. Clone the repo:
   ```bash
   git clone https://github.com/cozyyyaria/101346000_comp3123_labtest2.git
   cd 101346000_comp3123_labtest2
   ```
2. Install dependencies: `npm install`
3. Get a free API key at https://home.openweathermap.org/api_keys
4. Copy `.env.example` to `.env` and add your key:
   ```
   VITE_OWM_API_KEY=your_key_here
   ```
5. Start the app: `npm run dev`, then open http://localhost:5173

## Deployment (Vercel)
Imported from GitHub into Vercel (framework preset: **Vite**; build command `npm run build`; output directory `dist`). The `VITE_OWM_API_KEY` environment variable is set in **Vercel → Project → Settings → Environment Variables**, not committed to the repo.

## Screenshots

### Default load (Toronto, dark theme)
![Toronto](screenshots/1-toronto-dark.png)

### Search for another city
![Search](screenshots/2-search-different-country.png)

### Light theme
![Light theme](screenshots/3-Light-theme.png)

### City not found (error handling)
![Error](screenshots/4-error.png)

### Mobile view
![Mobile](screenshots/5-mobile.png)

### Postman – current weather endpoint
![Postman weather](screenshots/6-postman-current-weather.png)

### Postman – forecast endpoint
![Postman forecast](screenshots/7-postman-forecast.png)

### Postman – city not found (404)
![Postman 404](screenshots/nocityfound.png)

### Live app on Vercel
![Vercel](screenshots/8-vercel.png)

## Notes and assumptions
- Temperatures are shown in °C (`units=metric`); wind is converted from m/s to km/h.
- The 16-day forecast API (`/forecast/daily`) needs a paid plan, so the free **5-day / 3-hour** forecast is used and grouped into days. Today is skipped so the row shows the next 5 days.
- Times use the city's own time zone (the API's `timezone` offset), not the viewer's.
- Weather icons load over **HTTPS** so they work on the Vercel site.
- **API key:** Vite builds `VITE_` variables into the browser bundle, so the free key is visible in the browser's network tab. That is normal for a front-end-only app. A production app would call the API through a small backend so the key stays secret.
- New OpenWeatherMap keys can take up to ~2 hours to activate. Until then the app shows "Invalid API key".
