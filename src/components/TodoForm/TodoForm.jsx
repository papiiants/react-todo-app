import './TodoForm.scss'

const TodoForm = ({ children }) => {

  return (
    <form
      className="todo__form"
    >
      {children}
    </form>
  )
}

export default TodoForm