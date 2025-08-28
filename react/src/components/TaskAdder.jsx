import { useState } from "react";

const TaskAdder = ({ onTaskAdder }) => {
  const [task, setTask] = useState("");

  const addTask = (event) => {
    event.preventDefault();
    const newTask = {
      id: Math.random(),
      task: task,
    };

    onTaskAdder(newTask);
    setTask(""); // Clear the input after adding the task
  };
  return (
    <>
      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter Task"
          value={task}
          onChange={(e) => {
            setTask(e.target.value);
          }}
        />
        <button type="submit">Add</button>
      </form>
    </>
  );
};

export default TaskAdder ;