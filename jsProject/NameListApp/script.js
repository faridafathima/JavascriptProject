
function clickEvent() {
    const inputValue = document.getElementById("text");
    const text = inputValue.value.trim();
    if (text === "") return; // avoid empty input

    const nameList = document.getElementById("namesList");

    // create list item
    const li = document.createElement("li");

    // create span for the name
    const nameSpan = document.createElement("span");
    nameSpan.textContent = text + " ";
    li.appendChild(nameSpan);

    // create Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => {
        const newText = prompt("Edit name:", nameSpan.textContent.trim());
        if (newText) {
            nameSpan.textContent = newText + " ";
        }
    });

    // create Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => li.remove());

    li.appendChild(deleteBtn);
    li.appendChild(editBtn);

    nameList.appendChild(li); // add li to list
    inputValue.value = ""; // clear input
}