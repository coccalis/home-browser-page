import { useState } from "react";
import Card from "./Card";
import useLocalStorage from "../hooks/useLocalStorage";
import { FaTimesCircle } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { IoIosClose } from "react-icons/io";

const MS_PER_DAY = 86_400_000;

// "2026-12-23" becomes midnight *local* time.
// new Date("2026-12-23") would parse as UTC, which can land on the wrong day.
function parseDate(str) {
  const [y, m, d] = str.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function daysUntil(str) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((parseDate(str) - today) / MS_PER_DAY); // round absorbs daylight-saving shifts
}

function formatDate(str) {
  const date = parseDate(str);
  const sameYear = date.getFullYear() === new Date().getFullYear();
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    ...(sameYear ? {} : { year: "numeric" }),
  });
}

function badgeText(days) {
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  if (days > 1) return `${String(days).padStart(2, "0")} days`;
  return `${Math.abs(days)}d ago`;
}

const field =
  "rounded-lg border border-cafe-card-border bg-cafe-inset px-3 py-1.5 text-sm text-cafe-ink outline-none placeholder:text-cafe-muted focus:border-cafe-accent [color-scheme:dark]";

export default function Countdown() {
  const [countdowns, setCountdowns] = useLocalStorage("countdowns", []);
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  const resetForm = () => {
    setAdding(false);
    setTitle("");
    setDate("");
  };

  const addCountdown = (e) => {
    e.preventDefault();
    const name = title.trim();
    if (!name || !date) return;
    setCountdowns([
      ...countdowns,
      { id: crypto.randomUUID(), title: name, date },
    ]);
    resetForm();
  };

  const remove = (id) => setCountdowns(countdowns.filter((c) => c.id !== id));

  // ISO dates ("2026-12-23") sort correctly as plain strings
  const sorted = [...countdowns].sort((a, b) => a.date.localeCompare(b.date));
  const upcoming = sorted.filter((c) => daysUntil(c.date) >= 0);
  const past = sorted.filter((c) => daysUntil(c.date) < 0).reverse(); // most recent first
  const visible = [...upcoming, ...past];

  return (
    <Card icon={FaTimesCircle} title="Deadlines" meta="Next up">
      <ul className="divide-y divide-cafe-card-border">
        {visible.map((item) => {
          const days = daysUntil(item.date);
          const isPast = days < 0;
          const isSoon = days >= 0 && days <= 3;

          return (
            <li
              key={item.id}
              className={`group flex items-center gap-3 py-3 first:pt-0 ${isPast ? "opacity-60" : ""}`}
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-cafe-ink">
                  {item.title}
                </p>
                <p className="text-xs text-cafe-muted">
                  {formatDate(item.date)}
                </p>
              </div>

              <span
                className={`rounded-md bg-cafe-inset px-2 py-1 font-mono text-[11px] uppercase tracking-wider ${
                  isSoon ? "text-cafe-accent" : "text-cafe-muted"
                }`}
              >
                {badgeText(days)}
              </span>

              <button
                onClick={() => remove(item.id)}
                aria-label={`Delete ${item.title}`}
                className="text-cafe-muted opacity-0 transition hover:text-accent-coral focus-visible:opacity-100 group-hover:opacity-100"
              >
                <IoIosClose size={16} />
              </button>
            </li>
          );
        })}
      </ul>

      {visible.length === 0 && !adding && (
        <p className="py-1 text-sm text-cafe-muted">Nothing on the horizon.</p>
      )}

      {adding ? (
        <form
          onSubmit={addCountdown}
          onKeyDown={(e) => e.key === "Escape" && resetForm()}
          className="mt-3 flex flex-col gap-2"
        >
          <input
            autoFocus
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What's coming up?"
            aria-label="Countdown title"
            className={field}
          />
          <div className="flex items-center gap-2">
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              aria-label="Date"
              className={`${field} flex-1`}
            />
            <button
              type="submit"
              className="rounded-lg bg-cafe-control px-3 py-1.5 text-sm text-cafe-accent transition hover:text-cafe-ink"
            >
              Add
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="text-sm text-cafe-muted transition hover:text-cafe-ink"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <button
          onClick={() => setAdding(true)}
          className="mt-auto flex items-center gap-2 pt-4 text-sm text-cafe-accent transition hover:text-cafe-ink"
        >
          <FaPlus size={16} />
          Add a countdown
        </button>
      )}
    </Card>
  );
}
