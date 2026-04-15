import { useState } from "react";

function CounterSection() {
  const [count, setCount] = useState(0);

  return (
    <section className="section">
      <h2>Counter Widget</h2>
      <h1>{count}</h1>

      <div className="button-group">
        <button onClick={() => setCount(count + 1)}>Increment</button>

        <button onClick={() => count > 0 && setCount(count - 1)}>
          Decrement
        </button>

        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </section>
  );
}

export default CounterSection;