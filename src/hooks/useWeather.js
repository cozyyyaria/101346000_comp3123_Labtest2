import { useEffect, useMemo, useState } from 'react';
import { Subject, forkJoin, from, of } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, filter, map, switchMap, tap } from 'rxjs/operators';
import { getCurrentWeather, getForecast, friendlyError } from '../api/weatherApi';
import { groupForecastByDay } from '../utils/format';

/**
 * Custom hook that uses an RxJS Subject as a stream of city searches.
 *  - debounceTime: waits 400 ms so rapid searches don't spam the API
 *  - distinctUntilChanged: ignores searching the same city twice in a row
 *  - switchMap: cancels the previous request if a new city comes in
 *  - forkJoin: runs the current weather and forecast calls in parallel
 */
export default function useWeather(initialCity) {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // One Subject for the life of the component.
  const search$ = useMemo(() => new Subject(), []);

  useEffect(() => {
    const subscription = search$
      .pipe(
        map((city) => city.trim()),
        filter((city) => city.length > 0),
        debounceTime(400),
        distinctUntilChanged((a, b) => a.toLowerCase() === b.toLowerCase()),
        tap(() => {
          setLoading(true);
          setError('');
        }),
        switchMap((city) =>
          forkJoin({
            current: from(getCurrentWeather(city)),
            forecast: from(getForecast(city)),
          }).pipe(catchError((err) => of({ error: friendlyError(err) })))
        )
      )
      .subscribe((result) => {
        setLoading(false);
        if (result.error) {
          setError(result.error);
          return;
        }
        setWeather(result.current);
        setForecast(groupForecastByDay(result.forecast.list, result.forecast.city.timezone));
      });

    // Load the default city on first render.
    search$.next(initialCity);

    // Cleanup on unmount (like componentWillUnmount).
    return () => subscription.unsubscribe();
  }, [search$, initialCity]);

  const searchCity = (city) => search$.next(city);

  return { weather, forecast, loading, error, searchCity };
}
