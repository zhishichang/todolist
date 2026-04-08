import "./TodoItem.css";

function TodoItem({ todo, onDelete }) {
  return (
    <li className="todo-item">
      <span className="todo-text">{todo.text}???</span>
      <button className="delete-btn" onClick={() => onDelete(todo.id)}>
        删除todo
      </button>
    </li>
  );
}

export default TodoItem;
