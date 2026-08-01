function Filter({ filter, setFilter }) {
  return (
    <div className="filter">

      <button
        className={filter === "All" ? "active" : ""}
        onClick={() => setFilter("All")}
      >
        All
      </button>

      <button
        className={filter === "Pending" ? "active" : ""}
        onClick={() => setFilter("Pending")}
      >
        Pending
      </button>

      <button
        className={filter === "Completed" ? "active" : ""}
        onClick={() => setFilter("Completed")}
      >
        Completed
      </button>

    </div>
  );
}

export default Filter;