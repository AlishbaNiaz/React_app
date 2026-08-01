import { FaMoon, FaSun } from "react-icons/fa";

function Header({ darkMode, setDarkMode }) {
  return (
    <div className="header">
      <div>
        <h1>📋 Task Manager</h1>
        <p>Stay organized and productive</p>
      </div>

      <button
        className="theme-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? <FaSun /> : <FaMoon />}
      </button>
    </div>
  );
}

export default Header;