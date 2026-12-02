import { Routes, Route, Link } from "react-router";
import WorkoutsPage from "./pages/WorkoutsPage.jsx";
import NewWorkoutPage from "./pages/NewWorkoutPage.jsx";
import WorkoutDetailPage from "./pages/WorkoutDetailPage.jsx";
import ExercisesPage from "./pages/ExercisesPage.jsx";

function App() {
  return (
    <>
      {/* Navigation provisoire, pour tester (elle ira dans le Layout à l'étape F2) */}
      <nav>
        <Link to="/">Séances</Link> | <Link to="/workouts/new">Nouvelle</Link> |{" "}
        <Link to="/workouts/1">Séance 1</Link> |{" "}
        <Link to="/exercises">Exercices</Link>
      </nav>

      <Routes>
        <Route path="/" element={<WorkoutsPage />} />
        <Route path="/workouts/new" element={<NewWorkoutPage />} />
        <Route path="/workouts/:id" element={<WorkoutDetailPage />} />
        <Route path="/exercises" element={<ExercisesPage />} />
        <Route path="*" element={<p>Page introuvable</p>} />
      </Routes>
    </>
  );
}

export default App;
