import { useState } from 'react'
import './Header.css'

function Header({ onAdd }) {
  const [inputValue, setInputValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = inputValue.trim()
    if (text) {
      onAdd(text)
      setInputValue('')
    }
  }

  return (
    <header className="header">
      <h1>Todo List</h1>
      <form onSubmit={handleSubmit} className="todo-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="添加新任务..."
          className="todo-input"
        />
        <button type="submit" className="add-btn">添加</button>
      </form>
    </header>
  )
}

export default Header
