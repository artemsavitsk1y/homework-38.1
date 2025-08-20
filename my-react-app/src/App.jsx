import React from "react";
import "./App.css";
import Button from "./components/Button";

function App() {
  const handleClick = () => {
    alert("Кнопка натиснута!");
    console.log("Кнопка натиснута!");
  };

  return (
    <div>
      <h1>React + Vite</h1>
      <Button text="Натисни мене" type="button" onClick={handleClick} />
    </div>
  );
}

export default App;