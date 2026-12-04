import { Routes, Route } from "react-router";
import Layout from "./components/Layout.jsx";
import WorkoutsPage from "./pages/WorkoutsPage.jsx";
import NewWorkoutPage from "./pages/NewWorkoutPage.jsx";
import WorkoutDetailPage from "./pages/WorkoutDetailPage.jsx";
import ExercisesPage from "./pages/ExercisesPage.jsx";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<WorkoutsPage />} />
        <Route path="/workouts/new" element={<NewWorkoutPage />} />
        <Route path="/workouts/:id" element={<WorkoutDetailPage />} />
        <Route path="/exercises" element={<ExercisesPage />} />
        <Route path="*" element={<p>Page introuvable</p>} />
      </Route>
    </Routes>
  );
}

export default App;
