import React from "react"

const Buttons = React.memo(({onPlus, onMinus}) => {
  console.log("Buttons render")

  return (
    <div>
      <button onClick={onPlus}>+</button>
      <button onClick={onMinus} className="minus-btn">-</button>
    </div>
  )
})

export default Buttons