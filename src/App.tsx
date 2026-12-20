import { useState } from "react";
import type { Task } from "./types";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState<string>("");
  const listItems = tasks.map((t) => <li key={t.id}>{t.text}</li>);

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      done: false,
    };
    setTasks([...tasks, newTask]);
  }

  function handleTextChange(e: React.ChangeEvent<HTMLInputElement>) {
    setText(e.target.value);
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>
          Task: <input value={text} onChange={handleTextChange} />
        </label>

        <br />
        <button>Add</button>
      </form>
      <ul>{listItems}</ul>
    </>
  );
}

export default App;
