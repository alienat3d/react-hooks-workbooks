import React from "react"
import Buttons from "./Buttons.jsx";

// 4.3 Здесь мы потренируемся на простейшем счётчике React-хуки для закрепления.
// 4.4 Для начала мы сделаем так, чтобы у нас не происходил ререндер кнопок. Для этого перейдём в комп. Buttons и обернём его главную функцию в React.memo. А функции "decrementNum" & "incrementNum" мы обернём в хук useCallback с пустым массивом в качестве второго параметра.
const AnotherCounter = () => {
  const [count, setCount] = React.useState(0)

  const decrementNum = React.useCallback(() => setCount((count) => count - 1), [])
  const incrementNum = React.useCallback(() => setCount((count) => count + 1), [])

  return (
    <>
      <p>{count}</p>
      <Buttons onPlus={incrementNum} onMinus={decrementNum} />
    </>
  )
}

export default AnotherCounter