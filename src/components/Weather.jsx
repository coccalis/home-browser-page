import { LOCATION } from "../data/WeatherLocation";
import { describeWeather } from "../utils/weather";

const pill =
  "inline-flex items-center gap-2.5 rounded-2xl border border-cafe-border bg-cafe-control px-4 py-2.5 text-sm backdrop-blur-md";

export default function Weather({ weather, loading, error, compact = false }) {
  if (!weather) {
    if (compact) return null;
    return (
      <div className={pill} role="status">
        {loading && !error ? (
          <span className="h-4 w-36 animate-pulse rounded-xl bg-cafe-inset" />
        ) : (
          <span className="text-cafe-muted">Weather unavailable</span>
        )}
      </div>
    );
  }
  const { label, Icon } = describeWeather(weather.code, weather.isDay);
  const tooltip = `Feels like ${weather.feelsLike}°C`;

  if (compact) {
    return (
      <span
        title={`${label} · ${tooltip}`}
        className="flex items-center gap-1.5 text-sm text-cafe-ink"
      >
        <Icon size={18} className="text-cafe-accent" />
        {weather.temp}°
      </span>
    );
  }

  return (
    <div className={pill} title={tooltip}>
      <Icon size={20} className="text-cafe-accent" />
      <span className="font-semibold text-cafe-ink">{weather.temp}°C</span>
      <span className="text-cafe-muted">
        {label} · {LOCATION.name}
      </span>
    </div>
  );
}
