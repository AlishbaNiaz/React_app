import { useState } from "react";
import {
  FaTrash,
  FaEdit,
  FaCheck,
  FaSave,
  FaCalendarAlt,
} from "react-icons/fa";

function TaskCard({ task, tasks, setTasks }) {
  const [editing, setEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);

  // Delete Task
  const deleteTask = () => {
    setTasks(tasks.filter((t) => t.id !== task.id));
  };

  // Complete Task
  const toggleComplete = () => {
    setTasks(
      tasks.map((t) =>
        t.id === task.id
          ? { ...t, completed: !t.completed }
          : t
      )
    );
  };

  // Save Edited Task
  const saveTask = () => {
    setTasks(
      tasks.map((t) =>
        t.id === task.id
          ? { ...t, title: newTitle }
          : t
      )
    );

    setEditing(false);
  };

  return (
    <div className={`task-card ${task.completed ? "completed" : ""}`}>

      <div className="task-info">

        {editing ? (
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
        ) : (
          <h3>{task.title}</h3>
        )}

        <div className="task-details">

          <span className={`badge ${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>

          {task.date && (
            <span className="date">
              <FaCalendarAlt /> {task.date}
            </span>
          )}

        </div>

      </div>

      <div className="task-actions">

        <button
          className="complete-btn"
          onClick={toggleComplete}
        >
          <FaCheck />
        </button>

        {editing ? (
          <button
            className="save-btn"
            onClick={saveTask}
          >
            <FaSave />
          </button>
        ) : (
          <button
            className="edit-btn"
            onClick={() => setEditing(true)}
          >
            <FaEdit />
          </button>
        )}

        <button
          className="delete-btn"
          onClick={deleteTask}
        >
          <FaTrash />
        </button>

      </div>

    </div>
  );
}

export default TaskCard;