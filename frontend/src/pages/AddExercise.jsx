import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddWorkout.css"; // reuse same styles

function AddExercise() {
  const { workoutId } = useParams();
  const navigate = useNavigate();

  const [exerciseName, setExerciseName] = useState("");
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    if (!exerciseName || !sets || !reps || !weight) {
      setError("Please fill in all fields.");
      setIsSubmitting(false);
      return;
    }

    const newExercise = {
      WorkoutId: parseInt(workoutId),
      ExerciseName: exerciseName,
      Sets: parseInt(sets),
      Reps: parseInt(reps),
      Weight: parseInt(weight),
    };

    try {
      await axios.post("http://localhost:5000/exercises", newExercise);
      alert("Exercise added successfully!");
      navigate(`/workouts/${workoutId}`);
    } catch (err) {
      console.error("Error adding exercise:", err);
      setError("There was an error adding the exercise.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <Link to="/">
        <button className="home">Back to home</button>
      </Link>

      <Link to={`/workouts/${workoutId}`}>
        <button className="back-button">Back</button>
      </Link>

      <form className="add-workout-form" onSubmit={handleSubmit}>
        <h1 className="add-workout-h1">Add Exercise</h1>

        <div>
          <label>Exercise Name:</label>
          <input
            type="text"
            value={exerciseName}
            onChange={(e) => setExerciseName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Sets:</label>
          <input
            type="number"
            value={sets}
            onChange={(e) => setSets(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Reps:</label>
          <input
            type="number"
            value={reps}
            onChange={(e) => setReps(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Weight (kg):</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            required
          />
        </div>

        {error && <p className="form-error">{error}</p>}

        <button
          className="add-workout-button"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Add Exercise"}
        </button>
      </form>
    </div>
  );
}

export default AddExercise;
