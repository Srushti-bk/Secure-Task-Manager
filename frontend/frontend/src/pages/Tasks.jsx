import { useEffect, useState } from "react";
import API from "../api/api";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    API.get("/tasks")
      .then((res) => setTasks(res.data))
      .catch(() => alert("Failed to load tasks"));
  }, []);

  const addTask = async () => {
    try {
      await API.post("/tasks", { title });
      window.location.reload();
    } catch {
      alert("Error adding task");
    }
  };

  return (
    <div>
      <h2>Tasks</h2>
      <input
        placeholder="Task title"
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={addTask}>Add Task</button>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>{task.title}</li>
        ))}
      </ul>
    </div>
  );
}
