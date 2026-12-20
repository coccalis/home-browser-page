import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import Card from "./Card";
import NoteEditor from "./NoteEditor";
import { FaPlus, FaRegNoteSticky } from "react-icons/fa6";

function Notes() {
  const [notes, setNotes] = useLocalStorage("notes", []);
  const [editId, setEditId] = useState(null);

  const stopEdit = () => setEditId(null);

  const addNote = ({ title, body }) => {
    if (title || body) {
      setNotes([
        { id: crypto.randomUUID(), title, body, updatedAt: Date.now() },
        ...notes,
      ]);
    }
    stopEdit();
  };

  const updateNote = (id, { title, body }) => {
    setNotes(
      notes.map((n) =>
        n.id === id ? { ...n, title, body, updatedAt: Date.now() } : n,
      ),
    );
    stopEdit();
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
    stopEdit();
  };

  return (
    <Card icon={FaRegNoteSticky} title="Notes" meta="Quick capture">
      <div className="flex max-h-72 flex-col gap-2 overflow-y-auto">
        {notes.map((note) =>
          editId === note.id ? (
            <NoteEditor
              key={note.id}
              initial={note}
              onSave={(data) => updateNote(note.id, data)}
              onCancel={stopEdit}
              onDelete={() => deleteNote(note.id)}
            />
          ) : (
            <button
              key={note.id}
              onClick={() => setEditId(note.id)}
              className="rounded-xl bg-cafe-inset p-3 text-left transition hover:bg-cafe-control"
            >
              <span className="block text-sm font-semibold text-cafe-ink">
                {note.title || "Untitled"}
              </span>
              {note.body && (
                <span className="mt-1 line-clamp-2 block text-sm text-cafe-muted">
                  {note.body}
                </span>
              )}
            </button>
          ),
        )}
      </div>

      {notes.length === 0 && editId !== "new" && (
        <p className="py-1 text-sm text-cafe-muted">No notes yet.</p>
      )}

      {editId === "new" ? (
        <div className="mt-3">
          <NoteEditor
            key="new"
            initial={{ title: "", body: "" }}
            onSave={addNote}
            onCancel={stopEdit}
          />
        </div>
      ) : (
        <button
          onClick={() => setEditId("new")}
          className="mt-auto flex items-center gap-2 pt-4 text-sm text-cafe-accent transition hover:text-cafe-ink"
        >
          <FaPlus size={16} />
          Add a note
        </button>
      )}
    </Card>
  );
}

export default Notes;
