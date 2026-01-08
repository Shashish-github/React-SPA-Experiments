import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <h1>SPA Counter</h1>
      <p className="count">{count}</p>

      <div className="buttons">
        <button id="btn-decrement" className="decrement" onClick={() => setCount(prev => prev - 1)}>
          Decrement
        </button>
        <button id="btn-increment" className="increment" onClick={() => setCount(prev => prev + 1)}>
          Increment
        </button>
      </div>
    </div>
  );
}

export default App;
