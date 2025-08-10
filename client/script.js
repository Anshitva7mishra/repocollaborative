const exprEl = document.getElementById("expr");
const resultEl = document.getElementById("result");
let expression = "";

function updateDisplay() {
  exprEl.textContent = expression;
  try {
    let res = eval(expression || "0");
    resultEl.textContent = res;
  } catch {
    resultEl.textContent = "Error";
  }
}

document.querySelectorAll(".key").forEach((btn) => {
  btn.addEventListener("click", () => {
    const val = btn.dataset.value;
    const action = btn.dataset.action;
    if (action === "clear") {
      expression = "";
    } else if (action === "backspace") {
      expression = expression.slice(0, -1);
    } else if (action === "calculate") {
      try {
        expression = eval(expression).toString();
      } catch {
        expression = "";
      }
    } else {
      expression += val;
    }
    updateDisplay();
  });
});


document.addEventListener("keydown", (e) => {
  if (/[0-9+\-*.]/.test(e.key)) {
    expression += e.key;
  } else if (e.key === "Backspace") {
    expression = expression.slice(0, -1);
  } else if (e.key === "Enter") {
    try {
      expression = eval(expression).toString();
    } catch {
      expression = "";
    }
  } else if (e.key.toLowerCase() === "c") {
    expression = "";
  }
  updateDisplay();
});

updateDisplay();
