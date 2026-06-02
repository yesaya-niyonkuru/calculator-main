import { useState } from "react";

function App() {
  const [firstValue, setFirstValue] = useState(0);
  const [secondValue, setSecondValue] = useState(0);
  const [operator, setOperator] = useState("add");
  const [result, setResult] = useState(0);

  function handleOperation() {
    if (!isNaN(firstValue) && !isNaN(secondValue)) {
      switch (operator) {
        case "add":
          setResult(firstValue + secondValue);
          break;
        case "sub":
          setResult(firstValue - secondValue);
          break;
        case "multiply":
          setResult(firstValue * secondValue);
          break;
        case "divide":
          setResult(firstValue / secondValue);
          break;
      }
    } else {
      setResult("Invalid Number");
    }
  }

  return (
    <div>
      <div className="container">
        <input
          type="text"
          value={firstValue}
          className="firstNumber"
          onChange={(e) => setFirstValue(Number(e.target.value))}
        />
        <input
          type="text"
          value={secondValue}
          className="secondNumber"
          onChange={(e) => setSecondValue(Number(e.target.value))}
        />
        <div className="controls">
          <select name="" id="" onChange={(e) => setOperator(e.target.value)}>
            <option value="add">+</option>
            <option value="sub">-</option>
            <option value="multiply">*</option>
            <option value="divide">/</option>
          </select>
          <button
            onClick={() => {
              handleOperation();
            }}
          >
            Calculate
          </button>
        </div>
        <p>Operator: {operator}</p>
        <p>Result: {result}</p>
      </div>
    </div>
  );
}

export default App;
