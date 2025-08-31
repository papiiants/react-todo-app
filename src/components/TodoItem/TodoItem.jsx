import './TodoItem.scss'

const TodoItem = () => {

  return (
    <li
      className="todo__item todo-item"
      data-js-todo-item
    >
      <input
        className="todo-item__checkbox"
        id="${id}"
        type="checkbox"
        // ${isChecked ? 'checked' : ''}
      />
      <label
        className="todo-item__label"
        htmlFor="${id}"
        data-js-todo-item-label
      >
        {/*${title}*/}
      </label>
      <button
        className="todo-item__delete-button"
        data-js-todo-item-delete-button
        aria-label="Delete"
        title="Delete"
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
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </li>
  )
}

export default TodoItem