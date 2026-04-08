import './TodoItem.css'

function TodoItem({ text, completed }) {
  return (
    <li className={`todo-item ${completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          className="checkbox"
          defaultChecked={completed}
        />
        <span className="todo-text">{text}</span>
      </div>
      <button className="delete-btn">删除</button>
    </li>
  )
}

export default TodoItem
