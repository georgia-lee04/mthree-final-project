import { useState } from "react";
import "./App.css";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Workouts from "./pages/Workouts";
import WorkoutDetails from "./pages/WorkoutDetails";
import AddWorkout from "./pages/AddWorkout";
import EditWorkout from "./pages/EditWorkout";
import AddExercise from "./pages/AddExercise";

function App() {
  return (
    <>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/workouts" element={<Workouts />} />
          <Route path="/workouts/:id" element={<WorkoutDetails />} />
          <Route path="/add-workout" element={<AddWorkout />} />
          <Route path="/edit-workout/:id" element={<EditWorkout />} />
          <Route
            path="/workouts/:workoutId/add-exercise"
            element={<AddExercise />}
          />
        </Routes>
      </main>
    </>
  );
}

export default App;
