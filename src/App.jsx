import './App.css'
import React from "react";
// import ListComp from "./components/ListComp.jsx";
// import UniqueRandomList from "./components/List.jsx";
// import ListScroll from "./components/ListScroll.jsx";
// import Counter from "./components/Counter.jsx";
import AnotherCounter from "./components/AnotherCounter.jsx";

function App() {
  const [visibleList, setVisibleList] = React.useState(true);

  return (
    <div className="App">
      {/*<h1>Generate up to 10 random numbers from 1 to 10</h1>*/}
      {visibleList && <AnotherCounter />}
      <button onClick={() => setVisibleList(!visibleList)} className="show-hide-btn">{visibleList ? 'Скрыть' : 'Показать'}</button>
    </div>
  )
}

export default App
