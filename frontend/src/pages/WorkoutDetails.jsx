import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "./Api.jsx";
import "./WorkoutDetails.css";
import ExerciseList from "./ExerciseList.jsx";
import AddExercise from "./AddExercise.jsx";

export default function WorkoutDetails() {
  const { id } = useParams();
  const [workout, setWorkout] = useState(null);
  const [exercises, setExercises] = useState([]);
  const [showExerciseForm, setShowExerciseForm] = useState(false);

  useEffect(() => {
    API.get(`/workouts/${id}`)
      .then((res) => setWorkout(res.data))
      .catch((err) => console.error("Workout error:", err));

    API.get(`/workouts/${id}/exercises`)
      .then((res) => setExercises(res.data))
      .catch((err) => console.error("Exercise error:", err));
  }, [id]);

  if (!workout) return <p>Loading workout...</p>;

  return (
    <div>
      <Link to="/">
        <button className="home">Back to home</button>
      </Link>

      <Link to="/workouts">
        <button className="back-button">Back</button>
      </Link>
      <h1 className="workout-details-h1">
        You completed a {workout.WorkoutType} Workout ✅
      </h1>
      <div className="workout-details-container">
        <p>
          Date:{" "}
          {new Date(workout.WorkoutDate).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>

        <p>Duration: {workout.Duration} minutes</p>
        <p>Intensity: {workout.Intensity}</p>
        <p>Mood: {workout.Mood}</p>
        <p>Notes: {workout.Notes}</p>
        <Link to={`/workouts/${workout.WorkoutId}/add-exercise`}>
          <button className="add-exercise-button">Add Exercise</button>
        </Link>
        <ExerciseList workoutId={workout.WorkoutId} />
      </div>
    </div>
  );
}
