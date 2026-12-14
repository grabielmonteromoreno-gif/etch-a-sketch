


/* SELECCIONAR ELEMENTOS DEL DOM */

const grid = document.querySelector(".grid");


/* Functions */

function createCell() {
    const div = document.createElement("div");
    div.classList.add("cell");
    return div;
}
function generateCells(size) {
    grid.replaceChildren();
    const cells = size * size;
    grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${size}, 1fr)`;
    for (let i = 0; i < cells; i++) {
        grid.appendChild(createCell());
    }
}
generateCells(16);
const color = getComputedStyle(document.documentElement).getPropertyValue('--color-primary');
grid.addEventListener('mouseover', (event) => {
    
    if (event.target.classList.contains("cell")) {
        event.target.style.backgroundColor = color;
    }
})

const resizeGrid = document.querySelector("#resize-grid");
resizeGrid.addEventListener("click", () => {
    const newGridSize = prompt("Set new size for the grid, number  1 and 100", 16);
    const gridSize = Number(newGridSize);
    if (newGridSize === null) {
       return;
    } else if (!Number.isInteger(gridSize)) {
        alert("the valor is not an integer, most be an integer!");

    } else if (gridSize >= 1 && gridSize <= 100) {

        generateCells(gridSize);
    } else  {
         alert("Not a valid number !");
    }
})

const clearGrid = document.querySelector("#clear-grid");
clearGrid.addEventListener("click", () => {
    const cells = grid.querySelectorAll(".cell");
    cells.forEach(cell => {
        cell.style.backgroundColor= "";
    })
})