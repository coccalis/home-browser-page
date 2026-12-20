import { useState } from "react";
import { FaTrash } from "react-icons/fa6";

function NoteEditor({ initial, onSave, onCancel, onDelete }) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [body, setBody] = useState(initial?.body ?? "");

  const submit = (e) => {
    e.preventDefault();
    onSave({ title: title.trim(), body: body.trim() });
  };

  return (
    <form
      onSubmit={submit}
      onKeyDown={(e) => e.key === "Escape" && onCancel()}
      className="rounded-xl bg-cafe-inset p-3"
    >
      <input
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        aria-label="Note title"
        className="w-full bg-transparent text-sm font-semibold text-cafe-ink outline-none placeholder:text-cafe-muted"
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={3}
        placeholder="Write something..."
        aria-label="Note body"
        className="mt-1 w-full resize-none bg-transparent text-sm text-cafe-muted outline-none placeholder:text-cafe-muted/70"
      />
      <div className="mt-2 flex items-center gap-3 text-xs">
        {onDelete && (
          <button
            type="button"
            onClick={onDelete}
            aria-label="Delete note"
            className="text-cafe-muted transition hover:text-accent-coral"
          >
            <FaTrash size={15} />
          </button>
        )}
        <button
          type="button"
          onClick={onCancel}
          className="ml-auto text-cafe-muted transition hover:text-cafe-ink"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-md bg-cafe-control px-2.5 py-1 text-cafe-accent transition hover:text-cafe-ink"
        >
          Save
        </button>
      </div>
    </form>
  );
}

export default NoteEditor;
