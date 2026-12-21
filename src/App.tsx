import { useState } from "react";
import { Filters, type Filter, type Task } from "./types";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState<string>("");
  const [filter, setFilter] = useState<Filter>("All");

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (text.trim() === "") return;

    const task: Task = {
      id: crypto.randomUUID(),
      text,
      done: false,
    };
    setText("");
    setTasks([...tasks, task]);
  }

  function handleTextChange(e: React.ChangeEvent<HTMLInputElement>) {
    setText(e.target.value);
  }

  function handleDelete(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function handleToggle(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  const remainingCount = tasks.filter((t) => !t.done).length;

  const listItems = tasks.map((t) => (
    <li key={t.id} style={{ textDecoration: t.done ? "line-through" : "none" }}>
      <input
        type="checkbox"
        onChange={() => handleToggle(t.id)}
        checked={t.done}
      />
      {t.text}
      <button onClick={() => handleDelete(t.id)}>Delete</button>
    </li>
  ));

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>
          Task: <input value={text} onChange={handleTextChange} />
        </label>
        <button>Add</button>
      </form>
      <div>
        {Filters.map((f) => (
          <button key={f}>{f}</button>
        ))}

        <ul>{listItems}</ul>
        {tasks.length === 0 ? (
          <p>No tasks yet</p>
        ) : (
          <span>
            {remainingCount} {remainingCount === 1 ? "task" : "tasks"} left
          </span>
        )}
      </div>
    </>
  );
}

export default App;
