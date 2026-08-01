import TaskCard from "./TaskCard";

function TaskList({
  tasks,
  allTasks,
  setTasks,
}) {

  if (tasks.length === 0) {

    return (

      <div className="empty">

        <img
          src="https://cdn-icons-png.flaticon.com/512/7486/7486740.png"
          alt="empty"
        />

        <h2>No Tasks Found</h2>

        <p>
          Add a task to get started.
        </p>

      </div>

    );

  }

  return (

    <div className="task-list">

      {tasks.map((task) => (

        <TaskCard
          key={task.id}
          task={task}
          tasks={allTasks}
          setTasks={setTasks}
        />

      ))}

    </div>

  );

}

export default TaskList;