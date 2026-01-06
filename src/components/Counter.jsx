import React from "react";
import Count from "./Count.jsx";
import IsFive from "./IsFive.jsx";

// 5.4 Здесь у нас два счётчика, которые однако работают по-разному: 1) неправильный, написанный без использования хука "useMemo", подвисает и рассчитывается при каждом обновлении компонента, создан для наглядности; 2) правильный и задействует хук "useMemo".
// (go to [IsFive.jsx])
const Counter = () => {
  const [count1, setCount1] = React.useState(0)
  const [count2, setCount2] = React.useState(0)

  return (
    <>
      <p>Счётчик 1 (без useMemo):</p>
      <div className="counter">
        <button onClick={() => setCount1(count1 + 1)}>+</button>
        <Count id={1} value={count1} />
      </div>
      <p>Счётчик 2 (с useMemo):</p>
      <div className="counter">
        <button onClick={() => setCount2(count2 + 1)}>+</button>
        <Count id={2} value={count2} />
        <IsFive value={count2} />
      </div>
    </>
  )
}

export default Counter