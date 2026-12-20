import { useState } from "react";
import type { Task } from "./types";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState<string>("");
  const listItems = tasks.map((t) => <li key={t.id}>{t.text}</li>);

  function handleTextChange(e: React.ChangeEvent<HTMLInputElement>) {
    setText(e.target.value);
  }

  return (
    <>
      <form>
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
