// ============================
// Part 1: Variables & Conditionals
// ============================
let age = 18;

if (age >= 18) {
  document.getElementById("conditional-output").textContent = "You are an adult.";
} else {
  document.getElementById("conditional-output").textContent = "You are a minor.";
}

// ============================
// Part 2: Functions
// ============================

// Function 1: Calculate square of a number
function square(num) {
  return num * num;
}

// Function 2: Greet a user by name
function greet(name) {
  return `Hello, ${name}! Welcome to JavaScript.`;
}

// Display function outputs
document.getElementById("function-output").innerHTML = `
Square of 5: ${square(5)} <br>
${greet("Chinenye")}
`;

// ============================
// Part 3: Loops
// ============================

const fruits = ["Apple", "Banana", "Cherry"];
const loopOutput = document.getElementById("loop-output");

// Loop 1: for loop
for (let i = 0; i < fruits.length; i++) {
  let li = document.createElement("li");
  li.textContent = `Fruit ${i + 1}: ${fruits[i]}`;
  loopOutput.appendChild(li);
}

// Loop 2: while loop
let count = 1;
while (count <= 3) {
  let li = document.createElement("li");
  li.textContent = `Count: ${count}`;
  loopOutput.appendChild(li);
  count++;
}

// ============================
// Part 4: DOM Interactions
// ============================

// 1. Change text on button click
document.getElementById("change-text-btn").addEventListener("click", () => {
  document.getElementById("text-to-change").textContent = "The text has been changed!";
});

// 2. Toggle highlight class
document.getElementById("toggle-class-btn").addEventListener("click", () => {
  document.getElementById("highlight-text").classList.toggle("highlight");
});

// 3. Add a new list item dynamically
document.getElementById("add-item-btn").addEventListener("click", () => {
  const ul = document.getElementById("dynamic-list");
  const li = document.createElement("li");
  li.textContent = `New item ${ul.children.length + 1}`;
  ul.appendChild(li);
});
