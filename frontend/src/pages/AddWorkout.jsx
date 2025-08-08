import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./AddWorkout.css";

function AddWorkout() {
  const [workoutDate, setWorkoutDate] = useState("");
  const [workoutType, setWorkoutType] = useState("");
  const [duration, setDuration] = useState("");
  const [intensity, setIntensity] = useState("");
  const [mood, setMood] = useState([]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    if (!workoutDate || !duration || !intensity) {
      setError("Please fill in all required fields.");
      setIsSubmitting(false);
      return;
    }

    try {
      const newWorkout = {
        UserId: 1,
        WorkoutDate: workoutDate,
        WorkoutType: workoutType,
        Duration: parseInt(duration),
        Intensity: intensity,
        Mood: mood,
        Notes: notes,
      };

      const res = await axios.post(
        "http://localhost:5000/workouts",
        newWorkout
      );
      alert("Workout added successfully!");
      console.log("Workout added:", res.data);

      setWorkoutDate("");
      setWorkoutType("");
      setDuration("");
      setIntensity("");
      setMood("");
      setNotes("");
    } catch (err) {
      console.error("Error adding workout:", err);
      setError("There was an error adding the workout.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <Link to="/">
        <button className="home">Back to home</button>
      </Link>

      <Link to="/workouts">
        <button className="back-button">Back</button>
      </Link>

      <form className="add-workout-form" onSubmit={handleSubmit}>
        <h1 className="add-workout-h1">Add New Workout</h1>

        <div>
          <label>Date:</label>
          <input
            type="date"
            value={workoutDate}
            onChange={(e) => setWorkoutDate(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Workout Type:</label>
          <input
            type="text"
            value={workoutType}
            onChange={(e) => setWorkoutType(e.target.value)}
          />
        </div>

        <div>
          <label>Duration (mins):</label>
          <input
            type="number"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Intensity:</label>
          <select
            value={intensity}
            onChange={(e) => setIntensity(e.target.value)}
            required
          >
            <option value="">Select</option>
            <option value="Low">Low</option>
            <option value="Moderate">Moderate</option>
            <option value="High">High</option>
          </select>
        </div>

        <div>
          <label>Mood:</label>
          <input
            type="text"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
          />
        </div>

        <div>
          <textarea
            placeholder="Any notes?"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        {error && <p className="form-error">{error}</p>}

        <button
          className="add-workout-button"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Add Workout"}
        </button>
      </form>
    </div>
  );
}

export default AddWorkout;
