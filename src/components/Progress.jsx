function Progress({ tasks }) {

  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  const pending = total - completed;

  const percentage =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  return (
    <div className="progress-container">

      <div className="progress-header">

        <h3>Task Progress</h3>

        <span>{percentage}%</span>

      </div>

      <div className="progress-bar">

        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        ></div>

      </div>

      <div className="stats">

        <div className="stat-card">

          <h2>{total}</h2>

          <p>Total</p>

        </div>

        <div className="stat-card">

          <h2>{completed}</h2>

          <p>Completed</p>

        </div>

        <div className="stat-card">

          <h2>{pending}</h2>

          <p>Pending</p>

        </div>

      </div>

    </div>
  );
}

export default Progress;