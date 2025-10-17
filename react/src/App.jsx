import React, { useState } from "react";
import "./App.css";

function App() {
  const [numbers, setNumbers] = useState(["0", "0", "0"]);
  const [isSpinning, setIsSpinning] = useState(false);

  const spinCard = (index) => {
    return new Promise((resolve) => {
      let intervalId = setInterval(() => {
        setNumbers((prev) =>
          prev.map((val, i) =>
            i === index ? Math.floor(Math.random() * 10) : val
          )
        );
      }, 100);

      setTimeout(() => {
        clearInterval(intervalId);
        setNumbers((prev) =>
          prev.map((val, i) =>
            i === index ? Math.floor(Math.random() * 10) : val
          )
        );
        resolve();
      }, 2000);
    });
  };

  const handleTryLuck = async () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setNumbers(["⏳", "⏳", "⏳"]);

    await spinCard(0);
    await spinCard(1);
    await spinCard(2);

    const [a, b, c] = numbers;
    setIsSpinning(false);

    setTimeout(() => {
      if (a === b && b === c) {
        alert("Yay! You won!");
      } else {
        alert("Ohh! You lost!");
      }
    }, 200);
  };

  return (
    <div className="app">
      <h1>🎰 Lucky Three Machine 🎰</h1>

      <div className="card-container">
        {numbers.map((num, index) => (
          <div key={index} className="card">
            {num}
          </div>
        ))}
      </div>

      <button onClick={handleTryLuck} disabled={isSpinning}>
        {isSpinning ? "Rolling..." : "Try Your Luck"}
      </button>
    </div>
  );
}

export default App;