import { useState } from "react";

function TodoSection() {
  const [tasks, setTasks] = useState([
    { id: 1, task: "Learn React" },
    { id: 2, task: "Build Dashboard" },
    { id: 3, task: "Practice Hooks" },
    { id: 4, task: "Deploy App" },
  ]);

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter((item) => item.id !== id);
    setTasks(updatedTasks);
  };

  return (
    <section className="section">
      <h2>Todo List</h2>

      <ul>
        {tasks.map((item) => (
          <li key={item.id}>
            {item.task}
            <button onClick={() => deleteTask(item.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default TodoSection;