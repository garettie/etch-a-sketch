const sketch = document.querySelector(".sketch");
const btn = document.createElement("button");
const button = document.createElement("div");
button.classList.add("butt");
btn.textContent = "How many cells per side?";
document.body.prepend(button);
button.appendChild(btn);
btn.addEventListener("click", () => promptGrid());

function promptGrid() {
  document.querySelectorAll(".row").forEach((element) => {
    element.remove();
  });
  let numOfCells = prompt("How many cells per side?", 0);
  rows(numOfCells);
}

function rows(cells) {
  if (cells >= 100) {
    alert("That's too many!");
  } else {
    for (let i = 0; i < cells; i++) {
      const row = document.createElement("div");
      row.classList.add("row");
      sketch.appendChild(row);
      for (let i = 0; i < cells; i++) {
        const column = document.createElement("div");
        column.classList.add("column");
        row.appendChild(column);
        column.addEventListener("mouseenter", () => {
          column.style.backgroundColor = randColor();
        });
      }
    }
  }
}

function randColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}
