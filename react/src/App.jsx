import "./App.css";

import TaskAdder from "./components/TaskAdder";
import ToDoWithProps from "./components/ToDoWithProps";
import { useState } from "react";

function App() {
  const [toDoArray, setToDoArray] = useState([
    { id: 1, task: "Task 1 - Wakeup at 6 am" },
    { id: 2, task: "Task 2 - Do exercise" },
    { id: 3, task: "Task 3 - Go to college" },
    { id: 4, task: "Task 4 - Complete all Work" },
  ]);

  const addNewTaskToArray = (task) => {
    setToDoArray([...toDoArray, task]);
  };
  return (
    <>
     <center><ToDoWithProps todoArray={toDoArray} />
      <h1>Create New Task</h1>

      <TaskAdder onTaskAdder={addNewTaskToArray} /></center>
    </>
  );
}

export default App;