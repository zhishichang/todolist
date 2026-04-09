import TodoItem from "./TodoItem";
import "./TodoList.css";

function TodoList({ todos, onDelete }) {
  return (
    <section className="todo-list">
      {todos.length === 0 ? (
        <p className="empty-tip">暂无任务，添加一个吧！!!!</p>
      ) : (
        <ul className="todo-ul">
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onDelete={onDelete} />
          ))}
        </ul>
      )}
    </section>
  );
}

export default TodoList;
