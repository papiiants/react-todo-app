import '@/styles/globals.scss'
import './Todo.scss'
import TodoForm from '@components/TodoForm'
import Field from '@components/Field'
import Button from '@components/Button'
import TodoInfo from '@components/TodoInfo'
import TodoList from '@components/TodoList'
import TodoItem from '@components/TodoItem'

const Todo = () => {

  return (
    <>
      <div
        className="todo"
      >
        <h1 className="todo__title">To Do list</h1>
        <TodoForm>
          <Field/>
          <Button/>
        </TodoForm>
        <TodoForm>
          <Field/>
          <Button/>
        </TodoForm>
        <TodoInfo/>
        <TodoList>
          <TodoItem/>
        </TodoList>
      </div>
    </>
  )
}

export default Todo