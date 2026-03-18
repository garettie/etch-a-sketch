const sketch = document.querySelector(".sketch");
const btn = document.createElement("button");
btn.textContent = "How many cells per side?";
sketch.appendChild(btn);
btn.addEventListener("click", () => promptGrid());

function promptGrid() {
  let numOfCells = prompt("How many cells per side?", 0);
  grid(numOfCells);
}

function rows(cells) {
  for (let i = 0; i < cells; i++) {
    const row = document.createElement("div");
    row.classList.add("row");
    sketch.appendChild(row);
    for (let i = 0; i < cells; i++) {
      const column = document.createElement("div");
      column.classList.add("column");
      row.appendChild(column);
    }
  }
}

function grid(cells) {
  rows(cells);
}

// sketch div
// create n number of rows
// create n number of cells in each row: flex
//
