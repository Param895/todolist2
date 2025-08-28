import "../App.css";

const ToDoWithProps = ({ todoArray }) => {
  return (
    <>
      <center><h1 className="title">STATIC TODO LIST</h1></center>
      <ul className="to-do-list">
        {todoArray.map((todo) => (
          <li className="to-do-item" key={todo.id}>
            {todo.task}
          </li>
        ))}
      </ul>
    </>
  );
};

export default ToDoWithProps;