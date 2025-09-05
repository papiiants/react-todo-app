import './TodoInfo.scss'

const TodoInfo = (props) => {
  const {
    label,
    todosCount,
    onClick,
    hasDeleteButton = true,
  } = props

  return (
    <div className="todo__info">
      <div className="todo__total-tasks">
        {label}: <span>{todosCount}</span>
      </div>
      {todosCount > 0 && hasDeleteButton &&
        <button
          className="todo__delete-all-button"
          type="button"
          onClick={onClick}
        >
          Clear
        </button>
      }
    </div>
  )
}

export default TodoInfo