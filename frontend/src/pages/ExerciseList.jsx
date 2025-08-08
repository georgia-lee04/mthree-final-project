import React, { useEffect, useState } from "react";
import axios from "axios";

const ExerciseList = ({ workoutId }) => {
  const [exercises, setExercises] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchExercises = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/workouts/${workoutId}/exercises`
        );
        setExercises(response.data);
      } catch (err) {
        console.error("Failed to fetch exercises", err);
        setError("Could not load exercises.");
      }
    };

    if (workoutId) {
      fetchExercises();
    }
  }, [workoutId]);

  return (
    <div>
      <h3>Exercises</h3>
      {error && <p className="error">{error}</p>}
      {exercises.length > 0 ? (
        <ul>
          {exercises.map((ex) => (
            <li key={ex.ExerciseId}>
              {ex.ExerciseName} – {ex.Sets} sets of {ex.Reps} reps ({ex.Weight}
              kg)
            </li>
          ))}
        </ul>
      ) : (
        <p>No exercises added yet.</p>
      )}
    </div>
  );
};

export default ExerciseList;
