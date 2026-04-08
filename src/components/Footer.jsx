import './Footer.css'

function Footer({ total, completed }) {
  return (
    <footer className="footer">
      <span className="todo-count">共 {total} 项，已完成 {completed} 项</span>
    </footer>
  )
}

export default Footer
