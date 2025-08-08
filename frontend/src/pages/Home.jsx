import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <header>
        <h1 className="home-h1">Workout Tracker</h1>
        <p>Welcome to your fitness dashboard!</p>
      </header>

      <main>
        <div className="grid-container">
          <Link to="/workouts" className="grid-box-1">
            <h2 className="dashboard-title">Your Workouts</h2>
          </Link>

          <Link to="/add-workout" className="grid-box-2">
            <h2 className="dashboard-title">Add a workout</h2>
          </Link>

          <div className="grid-box-3">
            <h2 className="dashboard-title">Exercise Log</h2>
          </div>
        </div>

        <div className="ai-container">
          <h2 className="ai-title">
            Meet your <br /> AI Personal Trainer
          </h2>
        </div>
      </main>

      <footer>
        <p>This app was built by Georgia Lee</p>
      </footer>
    </div>
  );
}
