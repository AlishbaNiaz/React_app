import { useState } from "react";
import { FaPlus } from "react-icons/fa";

function AddTask({ tasks, setTasks }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [date, setDate] = useState("");

  const addTask = () => {
    if (title.trim() === "") {
      alert("Please enter a task.");
      return;
    }

    const newTask = {
      id: Date.now(),
      title,
      priority,
      date,
      completed: false,
    };

    setTasks([...tasks, newTask]);

    setTitle("");
    setPriority("Medium");
    setDate("");
  };

  return (
    <div className="add-task">

      <input
        type="text"
        placeholder="Enter a task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button onClick={addTask}>
        <FaPlus />
        Add Task
      </button>

    </div>
  );
}

export default AddTask;