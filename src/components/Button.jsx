

const Button = ({btnTxt, className}) => {
  return (
    <button className={`mr-3 py-4 px-6 rounded mt-3 mb-3 text-white hover:bg-blue-400 ${className}`}>{btnTxt}</button>
  )
}

export default Button