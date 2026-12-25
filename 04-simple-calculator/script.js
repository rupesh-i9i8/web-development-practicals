const first = document.getElementById("first");
const second = document.getElementById("second");
const result = document.getElementById("result");
const expression = document.getElementById("expression");
const keys = document.querySelectorAll("[data-key]");
let active = first;
let operator = "";
let completed = false;
let error = "";
let historyText = "";
const previous = new Map([[first, ""], [second, ""]]);

function refresh() {
  result.textContent = error || active.value || "0";
  expression.textContent = error ? "Clear or enter a new number" :
    historyText || (operator ? (first.value || "0") + " " + operator : "Enter a number");
  keys.forEach(key => {
    const selected = Boolean(operator) && key.dataset.key === operator;
    key.classList.toggle("selected", selected);
    if (["+", "−", "×", "÷"].includes(key.dataset.key)) key.setAttribute("aria-pressed", String(selected));
  });
  previous.set(first, first.value);
  previous.set(second, second.value);
}

function clearAll() {
  first.value = "";
  second.value = "";
  active = first;
  operator = "";
  completed = false;
  error = "";
  historyText = "";
  refresh();
}

function prepareEntry() {
  if (completed || error) clearAll();
  historyText = "";
}

function compute() {
  if (!operator || second.value === "" || second.value === "-") return false;
  const a = Number(first.value || 0);
  const b = Number(second.value);
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    error = "Invalid number";
    return false;
  }
  if (operator === "÷" && b === 0) {
    error = "Cannot divide by zero";
    return false;
  }
  const answers = { "+": a + b, "−": a - b, "×": a * b, "÷": a / b };
  const answer = answers[operator];
  if (!Number.isFinite(answer)) {
    error = "Result too large";
    return false;
  }
  historyText = first.value + " " + operator + " " + second.value + " =";
  first.value = String(Number(answer.toPrecision(12)));
  second.value = "";
  active = first;
  operator = "";
  return true;
}

function press(key) {
  if (key === "clear") { clearAll(); return; }
  if (["+", "−", "×", "÷"].includes(key)) {
    if (error) clearAll();
    if (operator && second.value !== "" && !compute()) { refresh(); return; }
    if (!first.value || first.value === "-") first.value = "0";
    operator = key;
    active = second;
    completed = false;
    historyText = "";
    refresh();
    return;
  }
  if (key === "=") {
    if (compute()) completed = true;
    refresh();
    return;
  }
  if (key === "backspace") {
    if (error) { clearAll(); return; }
    completed = false;
    historyText = "";
    active.value = active.value.slice(0, -1);
    refresh();
    return;
  }
  if (key !== "sign" && key !== "percent") prepareEntry();
  else { completed = false; error = ""; historyText = ""; }
  if (key === "sign" || key === "percent") {
    const number = Number(active.value || 0);
    active.value = String(key === "sign" ? -number : number / 100);
  } else if (key === ".") {
    if (!active.value.includes(".")) active.value = (active.value || "0") + ".";
  } else if (/^\d$/.test(key)) {
    if (active.value.length < 16) active.value = active.value === "0" ? key : active.value + key;
  }
  refresh();
}

keys.forEach(button => button.addEventListener("click", () => press(button.dataset.key)));
[first, second].forEach(input => {
  input.addEventListener("focus", () => { active = input; refresh(); });
  input.addEventListener("input", () => {
    if (!/^-?\d*\.?\d*$/.test(input.value)) input.value = previous.get(input);
    active = input;
    error = "";
    completed = false;
    historyText = "";
    refresh();
  });
});
document.addEventListener("keydown", event => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const typing = event.target === first || event.target === second;
  const map = { "*": "×", "/": "÷", "-": "−", "+": "+", Enter: "=", Escape: "clear", Backspace: "backspace" };
  if (event.target && event.target.tagName === "BUTTON" && event.key === "Enter") return;
  if (typing && !["Enter", "Escape", "+", "-", "*", "/"].includes(event.key)) return;
  if (typing && event.key === "-" && event.target.value === "") return;
  const key = map[event.key] || (/^[\d.%]$/.test(event.key) ? (event.key === "%" ? "percent" : event.key) : "");
  if (key) {
    event.preventDefault();
    press(key);
    if (typing && ["+", "−", "×", "÷"].includes(key) && !error) second.focus();
  }
});
refresh();

