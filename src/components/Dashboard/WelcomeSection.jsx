
import { useState, useEffect } from "react";

function WelcomeSection() {
  const [date, setDate] = useState("");

  useEffect(() => {
    const today = new Date();

    const formattedDate = today.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    setDate(formattedDate);
  }, []);

  return (
    <section className="welcome-section">
      <div>
        <h1>Welcome back, Student! 👋</h1>
        <p>Here's what's happening with your productivity today.</p>
      </div>

      <div className="welcome-date">
        {date}
      </div>
    </section>
  );
}

export default WelcomeSection;
