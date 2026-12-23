import type { Task } from "../types";

type TaskItemProps = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <li style={{ textDecoration: task.done ? "line-through" : "none" }}>
      <label>
        <input
          type="checkbox"
          onChange={() => onToggle(task.id)}
          checked={task.done}
        />
        {task.text}
      </label>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
}

export default TaskItem;
