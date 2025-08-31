import './TodoList.scss'

const TodoList = ({ children }) => {

  return (
    <ul
      className="todo__list"
    >
      {children}
    </ul>
  )
}

export default TodoList