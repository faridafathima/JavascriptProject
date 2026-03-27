// load saved colors or start empty
let colors = JSON.parse(localStorage.getItem("colors")) || [];

// render saved colors on page load
window.onload = function () {
    colors.forEach(color => createColorItem(color));
};

// clear all colors
function removeColors(){
    const coloursList = document.getElementById("coloursList");
    coloursList.innerHTML = ""; // clear UI

    colors = []; // clear array
    localStorage.removeItem("colors"); // clear storage
}

// add new color
function trigerClick(){
    const wholeEle = document.getElementById("ele");
    const input = document.getElementById("inputText");
    const enteredClr = input.value;

    if (enteredClr.trim() === "") return;

    colors.push(enteredClr);
    localStorage.setItem("colors", JSON.stringify(colors));

    createColorItem(enteredClr);

    input.value = "";
}

function createColorItem(enteredClr){
    const wholeEle = document.getElementById("ele");
    const coloursList = document.getElementById("coloursList");

    const listEle = document.createElement("li");

    const colorBtn = document.createElement("button");
    colorBtn.textContent = enteredClr;
    colorBtn.style.backgroundColor = enteredClr;

    colorBtn.addEventListener("click", () => {
        wholeEle.style.backgroundColor = enteredClr;
    });

     colorBtn.addEventListener("mouseover", () => {
        colorBtn.style.opacity = "0.7";
        colorBtn.style.cursor = "pointer";
        colorBtn.style.transform = "scale(1.1)";
    });

    colorBtn.addEventListener("mouseout", () => {
        colorBtn.style.opacity = "1";
        colorBtn.style.transform = "scale(1)";
    });

    // Delete button
    const btn = document.createElement("button");
    btn.textContent = "Delete";

    btn.addEventListener("click", () => {
        listEle.remove();

        colors = colors.filter(c => c !== enteredClr);
        localStorage.setItem("colors", JSON.stringify(colors));
    });

    listEle.appendChild(colorBtn);
    listEle.appendChild(btn);
    coloursList.appendChild(listEle);
}