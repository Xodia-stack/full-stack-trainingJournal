import { useParams } from "react-router";

function WorkoutDetailPage() {
  const { id } = useParams();
  return <h1>Séance n°{id}</h1>;
}

export default WorkoutDetailPage;
