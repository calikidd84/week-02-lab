// --- Counter ---
let count = 0;
const display = document.getElementById("count-display");

// Wire up the three buttons:
// Increment: add 1 to count and update display
// Decrement: subtract 1 and update display
// Reset: set count to 0 and update display

// Your code here
document.getElementById("increment-btn").addEventListener("click", () => {
  count++;
  display.textContent = count;
});

document.getElementById("decrement-btn").addEventListener("click", () => {
  count--;
  display.textContent = count;
});

document.getElementById("reset-btn").addEventListener("click", () => {
  count = 0;
  display.textContent = count;
});

// --- To-Do List ---
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;           // don't add empty items

  // 1. Create a new <li> element
  const item = document.createElement("li");
  // 2. Set its textContent to the input value
  item.textContent = text;
  // 3. Append it to the list
  list.appendChild(item);
  // 4. Clear the input field
  input.value = "";
  // 5. Focus the input (put the cursor back)
  input.focus();

    // Bonus: Add a click listener to the item to remove it when clicked
    item.addEventListener("click", () => {
        list.removeChild(item); // remove the clicked item from the list
    });





});
