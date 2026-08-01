import { useEffect, useState } from "react";
import "./App.css";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import AddTask from "./components/AddTask";
import Filter from "./components/Filter";
import TaskList from "./components/TaskList";
import Progress from "./components/Progress";
import Greeting from "./components/Greeting";

function App() {
  const [tasks, setTasks] = useState([]);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("All");

  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));

    if (saved) {
      setTasks(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const filteredTasks = tasks.filter((task) => {
    const matchSearch = task.title.toLowerCase().includes(search.toLowerCase());

    const matchFilter =
      filter === "All"
        ? true
        : filter === "Completed"
          ? task.completed
          : !task.completed;

    return matchSearch && matchFilter;
  });

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />

       <Greeting />

      <SearchBar search={search} setSearch={setSearch} />

      <AddTask tasks={tasks} setTasks={setTasks} />

      <Filter filter={filter} setFilter={setFilter} />

      <Progress tasks={tasks} />

      <TaskList tasks={filteredTasks} allTasks={tasks} setTasks={setTasks} />
    </div>
  );
}

export default App;
