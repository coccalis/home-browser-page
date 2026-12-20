import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import Card from "./Card";
import { FaCheck } from "react-icons/fa";
import { IoIosClose } from "react-icons/io";
import { FaPlus } from "react-icons/fa6";
import { CgNotes } from "react-icons/cg";

const FILTERS = ["all", "active", "done"];

function Todos() {
  const [todos, setTodos] = useLocalStorage("todos", []);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  const addTodo = (e) => {
    e.preventDefault();
    const title = text.trim();
    if (!title) return;
    setTodos([...todos, { id: crypto.randomUUID(), text: title, done: false }]);
    setText("");
  };

  const toggleTodo = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  const clearDone = () => setTodos(todos.filter((t) => !t.done));

  const doneCount = todos.filter((t) => t.done).length;
  const visible = todos.filter((t) =>
    filter === "all" ? true : filter === "done" ? t.done : !t.done,
  );
  return (
    <Card
      icon={CgNotes}
      title="To-do list"
      meta={`${doneCount} / ${todos.length} done`}
    >
      <div className="mb-3 flex items-center gap-1 text-xs">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-md px-2 py-1 capitalize transition ${
              filter === f
                ? "bg-cafe-control text-cafe-ink"
                : "text-cafe-muted hover:text-cafe-ink"
            }`}
          >
            {f}
          </button>
        ))}
        {doneCount > 0 && (
          <button
            onClick={clearDone}
            className="ml-auto text-cafe-muted transition hover:text-accent-coral"
          >
            Clear done
          </button>
        )}
      </div>

      <ul className="flex flex-col gap-1">
        {visible.map((todo) => (
          <li
            key={todo.id}
            className="group flex items-center gap-3 rounded-lg px-1 py-1.5"
          >
            <button
              onClick={() => toggleTodo(todo.id)}
              aria-label={todo.done ? "Mark as not done" : "Mark as done"}
              aria-pressed={todo.done}
              className={`grid size-5 shrink-0 place-items-center rounded-md border transition ${
                todo.done
                  ? "border-cafe-accent bg-cafe-accent text-night"
                  : "border-cafe-border hover:border-cafe-accent"
              }`}
            >
              {todo.done && <FaCheck size={14} strokeWidth={3} />}
            </button>

            <span
              className={`flex-1 text-sm ${
                todo.done ? "text-cafe-muted line-through" : "text-cafe-ink"
              }`}
            >
              {todo.text}
            </span>

            <button
              onClick={() => deleteTodo(todo.id)}
              aria-label="Delete task"
              className="text-cafe-muted opacity-0 transition hover:text-accent-coral focus-visible:opacity-100 group-hover:opacity-100"
            >
              <IoIosClose size={16} />
            </button>
          </li>
        ))}
      </ul>

      {visible.length === 0 && (
        <p className="py-3 text-sm text-cafe-muted">
          Nothing here. Enjoy the sunset.
        </p>
      )}

      <form
        onSubmit={addTodo}
        className="mt-auto flex items-center gap-2 pt-4 text-cafe-accent"
      >
        <FaPlus size={16} />
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task"
          aria-label="Add a task"
          className="w-full bg-transparent text-sm text-cafe-ink outline-none placeholder:text-cafe-accent/80"
        />
      </form>
    </Card>
  );
}

export default Todos;
