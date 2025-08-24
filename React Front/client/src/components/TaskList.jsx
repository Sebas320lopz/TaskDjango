import { useEffect, useState } from "react";
import { getAllTasks } from "../api/Taks.api";
import { TaskCard } from "./TaskCard";

export function TaskList({ tasks, onDelete }) {

  const [Tasks, setTasks] = useState([]);
  useEffect(() => {
    async function loadTasks() {
      const res = await getAllTasks();
      console.log(res.data);
      setTasks(res.data);
    }
    loadTasks();
  }, []);

  return (
    <div className="grid grid-cols-3 gap-3">
      {Tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}
