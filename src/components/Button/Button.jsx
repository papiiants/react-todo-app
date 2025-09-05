import './Button.scss'

const Button = (props) => {
  const {
    label,
    type = 'button',
    onClick,
  } = props

  return (
    <button
      className="button"
      type={type}
      onClick={onClick}
    >
      {label}
    </button>
  )
}

export default Button