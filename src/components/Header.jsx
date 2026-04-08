import './Header.css'

function Header() {
  return (
    <header className="header">
      <h1 className="title">待办事项</h1>
      <div className="input-container">
        <input
          type="text"
          className="todo-input"
          placeholder="请输入待办事项..."
        />
        <button className="add-btn">添加</button>
      </div>
    </header>
  )
}

export default Header
