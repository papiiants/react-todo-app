import './Field.scss'

const Field = (props) => {
  const {
    id,
    label,
    type = 'text',
    isSelect = false,
    value,
    onChange,
  } = props

  return (
    <div className="field">
      <label
        className={`field__label ${isSelect && 'field__label--select'}`}
        htmlFor={id}
      >
        {label}
      </label>
      {!isSelect ?
        <input
          className="field__input"
          id={id}
          type={type}
          placeholder=" "
          autoComplete="off"
          value={value}
          onChange={onChange}
        />
        :
        <select
          className="field__select"
          id={id}
          value={value}
          onChange={onChange}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      }
    </div>
  )
}

export default Field