import React from "react";
import App from "../App.jsx";

// 2.0 Перепишем этот функциональный компонент в классовый компонент для сравнения. Для начала мы наследуем наш новый класс от общего React-класса Component.
// 2.1 В классовых компонентах вёрстка помещается в метод "render". А стейт записывается через присвоение переменной "state" объекта.
// 2.2 Также, чтобы нам добраться до массива numbers мы прописываем следующую конструкцию "this.state.numbers".
// 2.3 А в функции добавление числа нам нужно также использовать метод "setState" для сохранения нового значения стейта.
class List extends React.Component {
  state = {
    numbers: [1, 2, 3]
  }

  addNumber = () => {
    const randomNumber = Math.round(Math.random() * 10);
    this.setState({
      numbers: [...this.state.numbers, randomNumber]
    });
  }

  componentDidMount() {
    console.log('Компонент был отображён.')
  }

  // Получает как минимум 2 аргумента: предыдущие пропсы и предыдущие данные стейта
  componentDidUpdate(prevProps, prevState, snapshot) {
    if (prevState.numbers.length !== this.state.numbers.length) {
      console.log('Компонент обновился')
    }
    console.log({
      "previous props": prevProps,
      "previous state": prevState,
      "current props": this.props,
      "current state": this.state
    });
  }

  componentWillUnmount() {
    console.log('Компонент будет удалён.')
  }

  render() {
    return (
      <>
        <ul>
          {
            this.state.numbers.map(number => (<li key={number}>{number}</li>))
          }
        </ul>
        <button onClick={this.addNumber}>New Number</button>
      </>
    )
  }
}

export default List;