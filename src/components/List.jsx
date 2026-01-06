// https://react.dev/reference/react/hooks
// Хук «useState» задаёт компоненту персональные локальные состояния или "стейт", которые содержат персональные данные. Они видны только ему (за исключением, если это чей-то родительский компонент, иначе данные будут видны дочерним компонентам также.), например при реализации какого-то переключателя.
import React from "react";

const UniqueRandomList = () => {
  const [numbers, setNumbers] = React.useState([]);
  const [count, setCount] = React.useState(0);
  const MAX_RANGE = 10; // Define your upper limit

  const addUniqueNumber = () => {
    // 1. Safety check: avoid infinite loops if the list is full
    if (numbers.length >= MAX_RANGE) {
      alert("All possible numbers have been generated!");
      return;
    }

    let randomNumber;
    let isDuplicate = true;

    // 2. Keep generating until isDuplicate is false
    while (isDuplicate) {
      randomNumber = Math.floor(Math.random() * MAX_RANGE) + 1;

      // Check if the new number is already in our state array
      if (!numbers.includes(randomNumber)) {
        isDuplicate = false;
      }
    }

    // 3. Update state with the new unique number
    setNumbers(prevNumbers => [...prevNumbers, randomNumber]);

    setCount(prevCount => prevCount + 1);
  };

  // В функциональном компоненте мы используем хук "useEffect" для того, чтобы получить возможность что-то сделать на определённых циклах жизни компонента. Также этот хук получает вторым аргументом зависимости. Например, если мы укажем пустой массив "[]", то Реакт будет знать, что нужно выполнить это действие лишь раз при загрузке компонента, а не следить за какими-то стейтами (аналог метода "componentDidMount" в классовых компонентах).
  // Итак, если ничего не указывать вторым аргументов в "useEffect", тогда код внутри будет загружаться, не только при первом рендеринге страницы, но и всякий раз при любом обновлении данных на странице.
  // Если же нам нужно следить за какой-то переменной, то мы можем поместить её внутрь массива "[var]" второго аргумента (аналог "componentUpdate")
  // Для запуска какого-то кода перед удалением компонента следует добавить такую конструкцию в конце кода: return () => {...} (аналог "componentWillUnmount)
  // componentDidUpdate (только слежка за стейтом count)
  React.useEffect(() => {
    console.log('Стейт count обновился')
  }, [count]);
  // componentDidUpdate (только слежка за стейтом numbers)
  React.useEffect(() => {
    console.log('Стейт numbers обновился')
  }, [numbers]);
  // componentDidUpdate
  React.useEffect(() => {
    console.log('Компонент обновился')
  });
  // componentDidMount + componentWillUnmount
  React.useEffect(() => {
    console.log('Компонент был обновлён')
    return () => {
      console.log('Компонент будет удалён')}
  }, []);

  return (
    <>
      <button onClick={addUniqueNumber}>New Number</button>
      <ul>
        {
          numbers.map((number, index) => (<li key={index}>{number}</li>))
        }
      </ul>
      <div>{count} numbers on the screen</div>
    </>
  )
}

export default UniqueRandomList