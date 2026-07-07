
import { useState } from 'react';
import './App.css';
import './counter.css';

function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((value) => value + 1);
  const decrement = () => setCount((value) => value - 1);
  const reset = () => setCount(0);

  return (
    <div className="App">
      
      <main className="counter-card">
        <p className="counter-label">Simple Counter</p>
        <h1 className="counter-value">{count}</h1>
        <p className="counter-description">Click the buttons below to change the count.</p>
        <div className="counter-buttons">
          <button className="decrement" onClick={decrement}>-</button>
          <button className="reset" onClick={reset}>Reset</button>
          <button className="increment" onClick={increment}>+</button>
        </div>
      </main>
    </div>
  );
}

export default App;
