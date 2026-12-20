import { useState } from "react";
import type { Task } from "./types";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState<string>("");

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

  const listItems = tasks.map((t) => <li key={t.id}>{t.text}</li>);
  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>
          Task: <input value={text} onChange={handleTextChange} />
        </label>
        <button>Add</button>
      </form>
      <ul>{listItems}</ul>
    </>
  );
}

export default App;
