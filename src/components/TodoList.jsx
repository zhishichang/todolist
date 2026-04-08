import TodoItem from './TodoItem'
import './TodoList.css'

function TodoList() {
  const todos = [
    { id: 1, text: '学习 React 基础知识', completed: false },
    { id: 2, text: '完成项目静态页面开发', completed: false },
    { id: 3, text: '搭建项目开发环境', completed: true },
    { id: 4, text: '了解 Vite 构建工具', completed: true },
  ]

  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          text={todo.text}
          completed={todo.completed}
        />
      ))}
    </ul>
  )
}

export default TodoList
