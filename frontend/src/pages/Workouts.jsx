import { useEffect, useState } from "react";
import API from "./Api";
import { Link } from "react-router-dom";
import "./Workouts.css";

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    API.get("http://localhost:5000/workouts")
      .then((res) => setWorkouts(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this workout?"
    );
    if (!confirmDelete) return;

    API.delete(`/workouts/${id}`)
      .then(() => {
        setWorkouts((prev) => prev.filter((w) => w.WorkoutId !== id));
      })
      .catch((err) => console.error("Failed to delete workout:", err));
  };

  return (
    <div>
      <Link to="/">
        <button className="home">Back to home</button>
      </Link>

      <h1 className="all-workouts-h1">All Workouts</h1>

      <Link to="/add-workout" className="add-workout-link">
        Add New Workout
      </Link>

      <ul>
        {workouts
          .sort((a, b) => new Date(b.WorkoutDate) - new Date(a.WorkoutDate))
          .map((w) => (
            <li key={w.WorkoutId}>
              <Link
                to={`/workouts/${w.WorkoutId}`}
                className="individual-workout-link"
              >
                {w.WorkoutType} on{" "}
                {new Date(w.WorkoutDate).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </Link>
              <Link to={`/edit-workout/${w.WorkoutId}`}>
                <button className="edit-button">Edit</button>
              </Link>
              <button
                onClick={() => handleDelete(w.WorkoutId)}
                className="delete-button"
                style={{ marginLeft: "10px" }}
              >
                Delete
              </button>
            </li>
          ))}
      </ul>
    </div>
  );
}
