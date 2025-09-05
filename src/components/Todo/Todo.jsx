import '@/styles/globals.scss'
import './Todo.scss'
import TodoForm from '@components/TodoForm'
import Field from '@components/Field'
import Button from '@components/Button'
import TodoInfo from '@components/TodoInfo'
import TodoList from '@components/TodoList'
import TodoItem from '@components/TodoItem'
import {useEffect, useState} from 'react'

const Todo = () => {
  const localStorageKey = 'allTasks'

  const [todoItems, setTodoItems] = useState(getItemsFromLocalStorage())
  const [input, setInput] = useState('')
  const [priority, setPriority] = useState('Low')
  const [dueDate, setDueDate] = useState(Date.now().toLocaleString())
  const [searchInput, setSearchInput] = useState('')
  const [sortType, setSortType] = useState('date') // priority
  const [sortOrder, setSortOrder] = useState('asc') //desc

  const activeTasks = sortTasks(todoItems.filter(item => item.isComplete !== true))
  const completedTasks = todoItems.filter(item => item.isComplete === true)

  useEffect(() => {
    saveItemsToLocalStorage(todoItems)
  }, [todoItems])

  function getItemsFromLocalStorage() {
    const rawData = localStorage.getItem(localStorageKey)

    if (!rawData) {
      return []
    }

    try {
      const parsedData = JSON.parse(rawData)
      return Array.isArray(parsedData) ? parsedData : []
    } catch {
      console.error('Todo items parse error')
      return []
    }
  }

  function saveItemsToLocalStorage(item) {
    localStorage.setItem(
      localStorageKey,
      JSON.stringify(item)
    )
  }

  function onChangeHandler(event) {
    setInput(event.target.value)
  }

  function selectPriorityHandler(event) {
    setPriority(event.target.value)
  }

  function selectDateHandler(event) {
    setDueDate(event.target.value)
  }

  function onAddButtonClickHandler(event) {
    event.preventDefault()
    if(input.trim()) {
      setTodoItems([
        ...todoItems,
        {
          id: Date.now(),
          name: input,
          priority,
          dueDate,
          isComplete: false,
        }
      ])
    }
    setInput('')
    setDueDate('')
    setPriority('Low')
  }

  function onDeleteTaskButtonClick(id) {
    const filteredTodoItems =
      todoItems.filter((item) => id !== item.id)

    setTodoItems(filteredTodoItems)
  }

  function deleteCompletedTasks() {
    setTodoItems(todoItems.filter(({ isComplete }) => !isComplete))
  }

  function onToggleTask(id) {
    const updatedItems = todoItems.map((item) =>
      item.id === id ? { ...item, isComplete: !item.isComplete } : item
    )
    setTodoItems(updatedItems)
  }

  function searchOnChangeHandler(event) {
    setSearchInput(event.target.value)
  }

  function toggleSortOrder(sortBy) {
    if(sortType === sortBy) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortType(sortBy)
      setSortOrder('asc')
    }
  }

  function sortTasks(tasks) {
    return tasks.slice().sort((a,b) => {
      if(sortType === 'priority') {
        const priorityOrder = {
          High: 1,
          Medium: 2,
          Low: 3,
        }

        return sortOrder === 'asc'
          ? priorityOrder[a.priority] - priorityOrder[b.priority]
          : priorityOrder[b.priority] - priorityOrder[a.priority]
      } else {
        return sortOrder === 'asc'
          ? new Date(a.dueDate) - new Date(b.dueDate)
          : new Date(b.dueDate) - new Date(a.dueDate)
      }
    })
  }

  return (
    <div className="todo-wrapper">
      <div className="todo">
        <h1 className="todo__title">To Do list</h1>
        <TodoForm>
          <div className="todo__row">
            <Field
              id="new-task"
              label="New task name"
              onChange={onChangeHandler}
              value={input}
            />
            <Field
              isSelect={true}
              id="priority"
              label="Priority"
              onChange={selectPriorityHandler}
              value={priority}
            />
          </div>
          <div className="todo__row">
            <Field
              type="date"
              id="due-date"
              label="Due date"
              onChange={selectDateHandler}
              value={dueDate}
            />
            <Button
              label="Add"
              type="submit"
              onClick={onAddButtonClickHandler}
            />
          </div>
        </TodoForm>
        {
          activeTasks.length > 0 &&
          <>
            <TodoForm>
              <Field
                id="search"
                label="Search active task"
                type="search"
                value={searchInput}
                onChange={searchOnChangeHandler}
              />
            </TodoForm>
            <TodoInfo
              hasDeleteButton={false}
              label="Active tasks"
              todosCount={activeTasks.length}
              onClick={() => setTodoItems([])}
            />
            <div className="todo__sort">
              <Button
                label="By date"
                onClick={() => toggleSortOrder('date')}
              />
              <Button
                label="By priority"
                onClick={() => toggleSortOrder('priority')}
              />
            </div>
          </>
        }
        <TodoList>
          {
            !searchInput &&
            activeTasks.length > 0 &&
            activeTasks.map(({ id, name, isComplete, priority, dueDate }) =>
              <TodoItem
                key={id}
                id={id}
                name={name}
                priority={priority}
                dueDate={dueDate}
                onClick={onDeleteTaskButtonClick}
                isComplete={isComplete}
                onToggle={onToggleTask}
              />
            )
          }
          {
            searchInput &&
            activeTasks
              .filter(({ name }) => name.toLowerCase()
                .includes(searchInput.toLowerCase()))
              .map(({ id, name, isComplete, priority, dueDate }) =>
                <TodoItem
                  key={id}
                  id={id}
                  name={name}
                  onClick={onDeleteTaskButtonClick}
                  isComplete={isComplete}
                  priority={priority}
                  dueDate={dueDate}
                  onToggle={onToggleTask}
                />
              )
          }

        </TodoList>
      </div>
      {
        completedTasks.length > 0 &&
        <div className="todo todo--completed">
          {
            <TodoInfo
              label="Completed tasks"
              todosCount={completedTasks.length}
              onClick={() => deleteCompletedTasks()}
            />
          }
        <TodoList>
          {
            completedTasks.map(({ id, name, isComplete, priority, dueDate }) =>
              <TodoItem
                key={id}
                id={id}
                name={name}
                onClick={onDeleteTaskButtonClick}
                isComplete={isComplete}
                priority={priority}
                dueDate={dueDate}
                onToggle={onToggleTask}
              />
            )
          }
        </TodoList>
      </div>
      }
    </div>
  )
}

export default Todo