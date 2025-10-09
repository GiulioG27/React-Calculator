import React from "react";

function Calculator({
  rows,
  handleSign,
  handleInput,
  handleDisable,
  handleDelete,
  addRow,
}) {
  return (
    <div>
      <button className="btn btn-primary mb-4" onClick={addRow}>
        Add row
      </button>
      <ul className="list-unstyled">
        {rows.length > 0 &&
          rows.map((row) => (
            <li key={row.id} className="d-flex justify-content-between mb-2">
              <select
                className="form-select mx-2"
                value={row.sign}
                onChange={() => handleSign(row.id)}
                disabled={row.isDisabled}
              >
                <option value={1}>+</option>
                <option value={-1}>-</option>
              </select>
              <input
                type="text"
                value={row.value}
                className="mx-2"
                onChange={(event) =>
                  handleInput(row.id, Number(event.target.value))
                }
                disabled={row.isDisabled}
              />
              <button
                className="btn btn-secondary mx-2"
                onClick={() => handleDisable(row.id)}
              >
                {row.isDisabled ? "Enable" : "Disable"}
              </button>
              <button
                className="btn btn-outline-danger mx-2"
                onClick={() => handleDelete(row.id)}
              >
                Delete
              </button>
            </li>
          ))}
      </ul>
      <p>
        Result{" "}
        {rows
          .filter((row) => !row.isDisabled)
          .reduce((acc, curr) => acc + curr.value * curr.sign, 0)}
      </p>
    </div>
  );
}

export default Calculator;
