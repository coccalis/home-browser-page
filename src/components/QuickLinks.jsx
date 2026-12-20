import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { IoIosClose } from "react-icons/io";
import { FaCheck, FaGlobe, FaPencil, FaPlus } from "react-icons/fa6";
import { moveItem } from "../utils/arrayOrder";

const DEFAULT_LINKS = [
  { id: "youtube", name: "YouTube", url: "https://www.youtube.com" },
  { id: "gmail", name: "Gmail", url: "https://mail.google.com" },
  { id: "github", name: "GitHub", url: "https://github.com" },
];

const pill =
  "inline-flex items-center gap-2 rounded-xl border border-cafe-border bg-cafe-control px-3.5 py-2 text-sm text-cafe-ink backdrop-blur-md transition";

const input =
  "rounded-lg border border-cafe-card-border bg-cafe-inset px-3 py-1.5 text-sm text-cafe-ink outline-none placeholder:text-cafe-muted focus:border-cafe-accent";

function normalizeUrl(input) {
  const raw = input.trim();
  if (!raw) return null;
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    return new URL(withProtocol).href;
  } catch {
    return null;
  }
}

function hostname(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function Favicon({ url }) {
  const [failed, setFailed] = useState(false);
  const host = hostname(url);

  if (failed || !host)
    return <FaGlobe size={16} className="text-cafe-accent" />;

  return (
    <img
      src={`https://www.google.com/s2/favicons?domain=${host}&sz=32`}
      alt=""
      width={16}
      height={16}
      onError={() => setFailed(true)}
      className="size-4 rounded-sm"
    />
  );
}

export default function QuickLinks() {
  const [links, setLinks] = useLocalStorage("quickLinks", DEFAULT_LINKS);
  const [editing, setEditing] = useState(false);
  const [adding, setAdding] = useState(false);
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [dragIndex, setDragIndex] = useState(null);

  const resetForm = () => {
    setAdding(false);
    setUrl("");
    setName("");
    setError("");
  };

  const addLink = (e) => {
    e.preventDefault();
    const href = normalizeUrl(url);
    if (!href) {
      setError("Enter a valid address, like github.com");
      return;
    }
    setLinks([
      ...links,
      {
        id: crypto.randomUUID(),
        name: name.trim() || hostname(href),
        url: href,
      },
    ]);
    resetForm();
  };

  const removeLink = (id) => setLinks(links.filter((l) => l.id !== id));

  return (
    <nav
      aria-label="Quick links"
      className="flex w-full max-w-4xl flex-col items-center gap-3"
    >
      <div className="flex flex-wrap justify-center gap-3">
        {links.map((link, index) =>
          editing ? (
            <span
              key={link.id}
              draggable
              onDragStart={() => setDragIndex(index)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIndex !== null)
                  setLinks(moveItem(links, dragIndex, index));
                setDragIndex(null);
              }}
              onDragEnd={() => setDragIndex(null)}
              className={`${pill} cursor-grab ${dragIndex === index ? "opacity-40" : ""}`}
            >
              <Favicon url={link.url} />
              {link.name}

              <button
                onClick={() => removeLink(link.id)}
                aria-label={`Remove ${link.name}`}
                className="text-cafe-muted transition hover:text-accent-coral"
              >
                <IoIosClose size={15} />
              </button>
            </span>
          ) : (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              className={`${pill} hover:border-accent-coral hover:text-accent-coral`}
            >
              <Favicon url={link.url} />
              {link.name}
            </a>
          ),
        )}

        <button
          onClick={() => setAdding((a) => !a)}
          className={`${pill} text-cafe-accent hover:border-cafe-accent`}
        >
          <FaPlus size={16} />
        </button>

        <button
          onClick={() => setEditing((e) => !e)}
          aria-label={editing ? "Done editing" : "Edit links"}
          aria-pressed={editing}
          className={`${pill} px-3 text-cafe-muted hover:text-cafe-ink`}
        >
          {editing ? <FaCheck size={16} /> : <FaPencil size={16} />}
        </button>
      </div>

      {adding && (
        <form
          onSubmit={addLink}
          onKeyDown={(e) => e.key === "Escape" && resetForm()}
          className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-cafe-border bg-cafe-hero p-3 backdrop-blur-md"
        >
          <input
            autoFocus
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Address (github.com)"
            aria-label="Link address"
            className={input}
          />
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name (optional)"
            aria-label="Link name"
            className={input}
          />
          <button
            type="submit"
            className="rounded-lg bg-cafe-control px-3 py-1.5 text-sm text-cafe-accent transition hover:text-cafe-ink"
          >
            Add link
          </button>
          <button
            type="button"
            onClick={resetForm}
            className="text-sm text-cafe-muted transition hover:text-cafe-ink"
          >
            Cancel
          </button>
          {error && (
            <p
              role="alert"
              className="w-full text-center text-xs text-accent-coral"
            >
              {error}
            </p>
          )}
        </form>
      )}
    </nav>
  );
}
