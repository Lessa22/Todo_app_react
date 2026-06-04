import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!newTask.trim()) return;

    const task = {
      text: newTask,
      completed: false,
    };

    setTasks([...tasks, task]);
    setNewTask("");
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  const toggleTask = (index) => {
    const updatedTasks = [...tasks];

    updatedTasks[index].completed =
      !updatedTasks[index].completed;

    setTasks(updatedTasks);
  };

  const clearAll = () => {
    setTasks([]);
  };

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <div className="container">
      <div className="todo-card">

        <h1>TODO APP</h1>

        <p className="counter">
          {completedCount} / {tasks.length} tâches terminées
        </p>

        <div className="input-group">
          <input
            type="text"
            placeholder="Ajouter une tâche..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && addTask()
            }
          />

          <button onClick={addTask}>
            Ajouter
          </button>
        </div>

        <ul>
          {tasks.map((task, index) => (
            <li key={index}>

              <span
                className={
                  task.completed
                    ? "completed"
                    : ""
                }
              >
                {task.text}
              </span>

              <div className="actions">

                <button
                  className="done-btn"
                  onClick={() =>
                    toggleTask(index)
                  }
                >
                  {task.completed
                    ? "<"
                    : "Ok"}
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteTask(index)
                  }
                >
                  x
                </button>

              </div>

            </li>
          ))}
        </ul>

        {tasks.length > 0 && (
          <button
            className="clear-btn"
            onClick={clearAll}
          >
            Tout supprimer
          </button>
        )}

      </div>
    </div>
  );
}

export default App;