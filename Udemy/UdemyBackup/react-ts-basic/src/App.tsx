import CourseGoal from "./components/CourseGoal.tsx";
import Header from "./components/Header.tsx";
import goalImage from "./assets/goals.jpg";
import { useState } from "react";
import CourseGoalList from "./components/CourseGoalList.tsx";
import NewGoal from "./components/NewGoal.tsx";

export type CourseGoal = {
  title: string;
  description: string;
  id: number;
};

function App() {
  const [goals, setGoals] = useState<CourseGoal[]>([]);

  function handleAddGoal(goal:string,summary:string) {
    setGoals((prevGoals) => {
      const newGoal = {
        id: Math.random(),
        title: goal,
        description: summary,
      };
      return [...prevGoals, newGoal];
    });
  }
  function handleDeleteGoa(id: number) {
    setGoals((prevGoals) =>
      prevGoals.filter((currentGoal) => currentGoal.id !== id),
    );
  }

  return (
    <main>
      <Header image={{ src: goalImage, alt: "A list og goal" }}>
        <h1>Your Course goal</h1>
      </Header>
      <NewGoal onAddGoal={handleAddGoal}/>
      <CourseGoalList goals={goals} onDeleteGoal={handleDeleteGoa} />
    </main>
  );
}

export default App;
