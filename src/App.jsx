import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Calculator from "./components/Calculator";
import "bootstrap/dist/css/bootstrap.css";

function App() {
  const [rows, setRows] = useState([
    { id: Date.now(), sign: 1, value: 0, isDisabled: 0 },
  ]);

  const handleSign = (id) =>
    setRows(
      rows.map((row) => (row.id === id ? { ...row, sign: row.sign * -1 } : row))
    );

  const handleInput = (id, val) => {
    setRows(rows.map((row) => (row.id === id ? { ...row, value: val } : row)));
  };

  const handleDisable = (id) => {
    setRows(
      rows.map((row) =>
        row.id === id ? { ...row, isDisabled: !row.isDisabled } : row
      )
    );
  };

  const handleDelete = (id) => {
    setRows(rows.filter((row) => row.id !== id));
  };

  const addRow = () => {
    setRows([...rows, { id: Date.now(), sign: 1, value: 0, isDisabled: 0 }]);
  };

  return (
    <Calculator
      rows={rows}
      handleSign={handleSign}
      handleInput={handleInput}
      handleDisable={handleDisable}
      handleDelete={handleDelete}
      addRow={addRow}
    />
  );
}

export default App;
