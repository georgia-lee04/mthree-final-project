import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";
import "./EditWorkout.css";

function EditWorkout() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [workoutDate, setWorkoutDate] = useState("");
  const [workoutType, setWorkoutType] = useState("");
  const [duration, setDuration] = useState("");
  const [intensity, setIntensity] = useState("");
  const [mood, setMood] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch workout data by ID
  useEffect(() => {
    axios
      .get(`http://localhost:5000/workouts/${id}`)
      .then((res) => {
        const data = res.data;
        setWorkoutDate(new Date(data.WorkoutDate).toISOString().split("T")[0]);
        setWorkoutType(data.WorkoutType || "");
        setDuration(data.Duration || "");
        setIntensity(data.Intensity || "");
        setMood(data.Mood || "");
        setNotes(data.Notes || "");
      })
      .catch((err) => {
        console.error("Error fetching workout:", err);
        setError("Failed to load workout.");
      });
  }, [id]);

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
      const updatedWorkout = {
        UserId: 1, // Update this if dynamic
        WorkoutDate: workoutDate,
        WorkoutType: workoutType,
        Duration: parseInt(duration),
        Intensity: intensity,
        Mood: mood, // backend handles string conversion
        Notes: notes,
      };

      await axios.put(`http://localhost:5000/workouts/${id}`, updatedWorkout);
      alert("Workout updated successfully!");
      navigate("/workouts");
    } catch (err) {
      console.error("Error updating workout:", err);
      setError("There was an error updating the workout.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {" "}
      <Link to="/">
        <button className="home">Back to home</button>
      </Link>
      <Link to="/workouts">
        <button className="back-button">Back</button>
      </Link>
      <form className="add-workout-form" onSubmit={handleSubmit}>
        <h1 className="edit-workout-h1">Edit Workout</h1>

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
            placeholder="Anything to add?"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        {error && <p className="form-error">{error}</p>}

        <button
          className="update-workout-button"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Updating..." : "Update Workout"}
        </button>
      </form>
    </div>
  );
}

export default EditWorkout;
