import Header from './components/Header'
import TodoList from './components/TodoList'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <TodoList />
      <Footer total={4} completed={2} />
    </div>
  )
}

export default App
