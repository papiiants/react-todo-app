import './TodoItem.scss'
import {useState} from 'react'


const TodoItem = (props) => {
  const {
    id,
    name,
    isComplete,
    priority,
    dueDate,
    onClick,
    onToggle,
    } = props

  const [isDisappearing, setIsDisappearing] = useState(false)

  const formattedDate = dueDate ? new Date(dueDate).toLocaleDateString() : ''

  function handleDelete() {
    setIsDisappearing(true)
    setTimeout(() => {
      onClick(id)
    }, 300)
  }

  return (
    <li
      className={`
      todo-item 
      todo-item--${priority?.toLowerCase() || 'low'} 
      ${isDisappearing ? 'is-disappearing' : ''}`}
    >
      <input
        className="todo-item__checkbox"
        id={id}
        type="checkbox"
        checked={isComplete}
        onChange={() => onToggle(id)}
      />
      <label
        className="todo-item__label"
        htmlFor={id}
      >
        {name}
      </label>
      <button
        className="todo-item__delete-button"
        aria-label="Delete"
        title="Delete"
        onClick={handleDelete}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 5L5 15M5 5L15 15"
            stroke="#757575"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <div className="todo-item__extra">
        <div className="todo-item__priority">{priority}</div>
        {
          dueDate &&
          <div className="todo-item__due-date">{formattedDate}</div>
        }
      </div>
    </li>
  )
}

export default TodoItem