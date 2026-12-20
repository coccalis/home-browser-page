import { FaExternalLinkAlt } from "react-icons/fa";
import useFetch from "../hooks/useFetch";
import {
  toList,
  latestResult,
  nextFixture,
  getKickoff,
  formatKickoff,
  formatDay,
} from "../utils/matches";

const BASE = "https://www.thesportsdb.com/api/v1/json/123";
const REFRESH = 30 * 60 * 1000;

export default function TeamMatches({ team }) {
  const last = useFetch(`${BASE}/eventslast.php?id=${team.id}`, {
    refreshMs: REFRESH,
  });
  const next = useFetch(`${BASE}/eventsnext.php?id=${team.id}`, {
    refreshMs: REFRESH,
  });

  if (last.loading || next.loading) {
    return (
      <div role="status" className="flex flex-col gap-3">
        <div className="h-14 animate-pulse rounded-xl bg-cafe-inset" />
        <div className="h-4 animate-pulse rounded bg-cafe-inset" />
      </div>
    );
  }

  if (!last.data && !next.data) {
    const rateLimited = [last.error, next.error].some(
      (e) => e?.response?.status === 429,
    );
    return (
      <p className="text-sm text-cafe-muted">
        {rateLimited
          ? "Too many requests. Try again in a minute."
          : "Sports data unavailable."}
      </p>
    );
  }

  const result = latestResult(toList(last.data));
  const fixture = nextFixture(toList(next.data));
  const resultDate = result && getKickoff(result);
  const fixtureDate = fixture && getKickoff(fixture);

  return (
    <div className="flex flex-1 flex-col">
      {result ? (
        <div className="flex items-center justify-between gap-3 py-2">
          <span className="flex-1 truncate text-sm font-semibold text-cafe-ink">
            {result.strHomeTeam}
          </span>
          <div className="text-center">
            <div className="rounded-xl bg-cafe-inset px-3 py-2 font-mono text-lg tracking-widest text-cafe-accent">
              {result.intHomeScore} : {result.intAwayScore}
            </div>
            {resultDate && (
              <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-cafe-muted">
                {formatDay(resultDate)}
              </p>
            )}
          </div>
          <span className="flex-1 truncate text-right text-sm font-semibold text-cafe-ink">
            {result.strAwayTeam}
          </span>
        </div>
      ) : (
        <p className="py-2 text-sm text-cafe-muted">No recent results.</p>
      )}

      <div className="mt-auto flex flex-col items-center justify-between gap-3 border-t border-cafe-card-border pt-4 text-sm text-cafe-muted">
        <div className="mt-auto flex items-center justify-between gap-3">
          {fixture ? (
            <>
              <span className="truncate">
                Next · {fixture.strHomeTeam} vs {fixture.strAwayTeam}
              </span>
              {fixtureDate && (
                <span className="shrink-0 font-mono text-cafe-ink">
                  {formatKickoff(fixtureDate)}
                </span>
              )}
            </>
          ) : (
            <span>No upcoming match found.</span>
          )}
        </div>
        <div className="w-full flex flex-row">
          <a
            href={team.urlSofaScore}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1 self-start text-xs text-cafe-muted transition hover:text-cafe-accent"
          >
            Full schedule <FaExternalLinkAlt size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}
