export const toList = (data) => data?.events ?? data?.results ?? [];

const hasScore = (e) => e.intHomeScore != null && e.intAwayScore != null;

export function getKickoff(event) {
  const raw =
    event.strTimestamp ||
    (event.dateEvent && `${event.dateEvent}T${event.strTime || "00:00:00"}`);
  if (!raw) return null;
  const date = new Date(
    raw.endsWith("Z") || raw.includes("+") ? raw : `${raw}Z`,
  );
  return Number.isNaN(date.getTime()) ? null : date;
}

const time = (e) => getKickoff(e)?.getTime() ?? 0;

export function latestResult(events) {
  return events.filter(hasScore).sort((a, b) => time(b) - time(a))[0] ?? null;
}

export function nextFixture(events) {
  const now = Date.now();
  return (
    events.filter((e) => time(e) > now).sort((a, b) => time(a) - time(b))[0] ??
    null
  );
}

export function formatKickoff(date) {
  const clock = date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
  if (date.toDateString() === new Date().toDateString()) return clock;
  const day = date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  return `${day} · ${clock}`;
}

export function formatDay(date) {
  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}
