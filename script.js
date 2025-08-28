
const container = document.querySelector(".grid-container");
const sizeButton = document.querySelector("#sizeButton");

function createGrid(size) {
    container.innerHTML = ""; // Clear existing grid

    function getRandomColor() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`;
    }

    function darkenColor(currentColor) {
        // Extract r,g,b values from the rgb string
        const rgbValues = currentColor.match(/\d+/g).map(Number);
        
        // Reduce each value by 10%
        const darkerR = Math.floor(rgbValues[0] * 0.9);
        const darkerG = Math.floor(rgbValues[1] * 0.9);
        const darkerB = Math.floor(rgbValues[2] * 0.9);
        
        return `rgb(${darkerR}, ${darkerG}, ${darkerB})`;
    }

        
        const totalSquares = size * size;
        for(let i = 0; i < totalSquares; i++) {
            const cell = document.createElement("div");
            cell.classList.add("grid-item");
            cell.style.flex = `1 0 calc(100% / ${size})`;
        
            
            cell.dataset.interactions = "0";
            cell.addEventListener("mouseover", (e) => {
            const interactions = parseInt(e.target.dataset.interactions);
               
            if (interactions === 0) {
                // First hover: set random color
                e.target.style.backgroundColor = getRandomColor();
            } else if (interactions < 10) {
                // Subsequent hovers: darken current color
                e.target.style.backgroundColor = darkenColor(e.target.style.backgroundColor);
            }
            // Increment interaction count
            e.target.dataset.interactions = interactions + 1;
        });

        container.appendChild(cell);
        }
    }
createGrid(60); // Initial grid size 60x60

sizeButton.addEventListener("click", () => {
    const userInput = prompt("enter number of square per side (max 100):");
    const size = parseInt(userInput);

    if(size && size > 0 && size <= 100) {
        createGrid(size);
    } else {
        alert("Invalid input! Please enter a number between 1 and 100.");
    }
});

