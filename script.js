// Helper function: writes any HTML into the #out div
function render(html) {
  document.getElementById('out').innerHTML = html;
}

/* 
  ------------------------------------------
  Demo Functions Section (from class)
  ------------------------------------------
*/

// Function 1 — greet()
function greet() {
  const name = prompt("What's your name?");
  if (name && name.trim() !== "") {
    render(`Hello, <b>${name}</b>!`);
  } else {
    render("Hello there! 👋");
  }
}

// Function 2 — averageNumbers()
function averageNumbers() {
  const input = prompt("Enter numbers separated by commas:");
  if (!input) {
    render("❌ No input provided.");
    return;
  }

  const numbers = input.split(",").map(n => Number(n.trim())).filter(n => !isNaN(n));
  if (numbers.length === 0) {
    render("❌ Please enter valid numbers.");
    return;
  }

  const sum = numbers.reduce((a, b) => a + b, 0);
  const avg = sum / numbers.length;
  render(`Numbers: ${numbers.join(", ")}<br>Average: <b>${avg.toFixed(2)}</b>`);
}

// Function 3 — timeOfDay()
function timeOfDay() {
  const hour = new Date().getHours();
  let message;

  if (hour < 12) {
    message = "☀️ Good morning!";
  } else if (hour < 18) {
    message = "🌤️ Good afternoon!";
  } else {
    message = "🌙 Good evening!";
  }

  render(message);
}

// Function 4 — randomBetween()
function randomBetween() {
  const min = Number(prompt("Enter a minimum number:"));
  const max = Number(prompt("Enter a maximum number:"));

  if (isNaN(min) || isNaN(max) || min >= max) {
    render("❌ Invalid range. Please try again.");
    return;
  }

  const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
  render(`🎲 Random number between ${min} and ${max}: <b>${randomNum}</b>`);
}

function clearOutput() {
  render("Output cleared.");
}

document.getElementById('btnGreet').addEventListener('click', greet);
document.getElementById('btnAvg').addEventListener('click', averageNumbers);
document.getElementById('btnTime').addEventListener('click', timeOfDay);
document.getElementById('btnRandom').addEventListener('click', randomBetween);
document.getElementById('btnClear').addEventListener('click', clearOutput);


function changeTitle() {
  const title = document.getElementById('pageTitle');
  if (title) {
    title.textContent = "Welcome to Frxnk’s Function Playground!";
    render("✅ Page title changed successfully!");
  } else {
    render("⚠️ Couldn't find the title element!");
  }
}

let colorIndex = 0;
const colors = ['red', 'green', 'orange', 'blue', 'purple'];

function cycleColor() {
  const out = document.getElementById('out');
  if (!out) return;

  out.style.color = colors[colorIndex];
  render(`Text color changed to <b>${colors[colorIndex]}</b>`);

  colorIndex = (colorIndex + 1) % colors.length;
}

function randomBgColor() {
  const out = document.getElementById('out');
  if (!out) return;

  const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
  out.style.backgroundColor = randomColor;
  render(`🎨 Background color changed to <b>${randomColor}</b>`);
}

function doubleNumber() {
  const input = prompt("Enter a number to double:");
  const num = Number(input);

  if (isNaN(num)) {
    render("❌ That’s not a valid number!");
    return;
  }

  const result = num * 2;
  render(`The double of ${num} is <b>${result}</b>.`);
}

document.getElementById('btnChangeTitle').addEventListener('click', changeTitle);
document.getElementById('btnCycleColor').addEventListener('click', cycleColor);
document.getElementById('btnBgColor').addEventListener('click', randomBgColor);
document.getElementById('btnDouble').addEventListener('click', doubleNumber);
