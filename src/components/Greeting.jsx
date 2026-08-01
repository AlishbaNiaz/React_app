function Greeting() {
  const hour = new Date().getHours();

  let greeting = "";

  if (hour < 12) {
    greeting = "Good Morning ☀️";
  } else if (hour < 17) {
    greeting = "Good Afternoon 🌤️";
  } else {
    greeting = "Good Evening 🌙";
  }

  return (
    <div className="greeting">
      <div>
        <h2>{greeting}, Alishba 👋</h2>{" "}
        <p>Let's complete your tasks today! 🚀</p>
      </div>

      <div className="greeting-date">
        <h3>
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
          })}
        </h3>

        <span>
          {new Date().toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </span>
      </div>
    </div>
  );
}

export default Greeting;
