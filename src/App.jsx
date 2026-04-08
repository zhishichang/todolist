import './App.css'

function App() {
  return (
    <div className="app">
      <h1 className="title">待办事项</h1>

      <div className="input-container">
        <input
          type="text"
          className="todo-input"
          placeholder="请输入待办事项..."
        />
        <button className="add-btn">添加</button>
      </div>

      <ul className="todo-list">
        <li className="todo-item">
          <div className="todo-content">
            <input type="checkbox" className="checkbox" />
            <span className="todo-text">学习 React 基础知识</span>
          </div>
          <button className="delete-btn">删除</button>
        </li>

        <li className="todo-item">
          <div className="todo-content">
            <input type="checkbox" className="checkbox" />
            <span className="todo-text">完成项目静态页面开发</span>
          </div>
          <button className="delete-btn">删除</button>
        </li>

        <li className="todo-item completed">
          <div className="todo-content">
            <input type="checkbox" className="checkbox" defaultChecked />
            <span className="todo-text">搭建项目开发环境</span>
          </div>
          <button className="delete-btn">删除</button>
        </li>

        <li className="todo-item completed">
          <div className="todo-content">
            <input type="checkbox" className="checkbox" defaultChecked />
            <span className="todo-text">了解 Vite 构建工具</span>
          </div>
          <button className="delete-btn">删除</button>
        </li>
      </ul>

      <div className="footer">
        <span className="todo-count">共 4 项，已完成 2 项</span>
      </div>
    </div>
  )
}

export default App
