import Card from "./Card";
import TeamMatches from "./TeamMatches";
import { TEAMS } from "../data/teams";
import useLocalStorage from "../hooks/useLocalStorage";
import { FaTrophy } from "react-icons/fa";

export default function Sports() {
  const [teamId, setTeamId] = useLocalStorage("sportsTeam", TEAMS[0].id);
  const team = TEAMS.find((t) => t.id === teamId) ?? TEAMS[0];

  return (
    <Card icon={FaTrophy} title="Sports" meta={team.league}>
      {TEAMS.length > 1 && (
        <div className="mb-3 flex flex-wrap gap-1 text-xs">
          {TEAMS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTeamId(t.id)}
              aria-pressed={t.id === team.id}
              className={`rounded-md px-2 py-1 transition ${
                t.id === team.id
                  ? "bg-cafe-control text-cafe-ink"
                  : "text-cafe-muted hover:text-cafe-ink"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
      )}

      <TeamMatches key={team.id} team={team} />
    </Card>
  );
}
