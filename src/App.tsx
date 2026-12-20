import { useState } from "react";
import type { Task } from "./types";

const initialTasks: Task[] = [
  { id: 1, text: "Studying", done: false },
  { id: 2, text: "Chore", done: false },
];
function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const listItems = tasks.map((t) => <li key={t.id}>{t.text}</li>);

  return <ul>{listItems}</ul>;
}

export default App;
