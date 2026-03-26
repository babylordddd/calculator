function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b == 0) return "Error";
    return a / b;
}

const display = document.querySelector('[data-current-operand]');

function evaluate() {
    let expression = display.textContent;
    
    // Replace display symbols with actual operators
    expression = expression.replace(/x/g, '*').replace(/÷/g, '/');
    
    // First, handle * and / from left to right (repeatedly until none left)
    while (/\d+\.?\d*\s*[*\/]\s*\d+\.?\d*/.test(expression)) {
        expression = expression.replace(/(\d+\.?\d*)\s*([*\/])\s*(\d+\.?\d*)/, (match, a, op, b) => {
            a = Number(a);
            b = Number(b);
            if (op === '*') return a * b;
            if (op === '/') return b === 0 ? "Error" : a / b;
        });
    }
    
    // Then handle + and - from left to right (repeatedly until none left)
    while (/\d+\.?\d*\s*[+\-]\s*\d+\.?\d*/.test(expression)) {
        expression = expression.replace(/(\d+\.?\d*)\s*([+\-])\s*(\d+\.?\d*)/, (match, a, op, b) => {
            a = Number(a);
            b = Number(b);
            if (op === '+') return a + b;
            if (op === '-') return a - b;
        });
    }
    
    display.textContent = expression;
    operator = null;
}
const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const clearButton = document.querySelector('[data-action="clear"]');
const deleteButton = document.querySelector('[data-action="delete"]');
const decimalButton = document.querySelector('[data-action="decimal"]');
const equalsButton = document.querySelector('[data-action="equal"]');

let nums = [];
let operator = null;
const operators = Array.from(operatorButtons).map(btn => btn.innerHTML);

numberButtons.forEach((button) => 
    button.addEventListener('click', () => {
        if(display.textContent === "0") {
            display.textContent = "";
        }
        display.textContent += button.dataset.number; 
    }))

operatorButtons.forEach((button) => button.addEventListener('click', () => {
    
    if (display.textContent.slice(-1) === button.innerHTML) return;
    else if (operators.includes(display.textContent.slice(-1))){
        display.textContent = display.textContent.slice(0,-1) + button.innerHTML;
        operator = button.dataset.operator;
    }
    else  {
        display.textContent += button.innerHTML;
        operator = button.dataset.operator;
    }
}))

clearButton.addEventListener('click', () => {
    display.textContent = "0";
    nums = [];
    operator = null;
})

deleteButton.addEventListener('click', () => {
    if (display.textContent === "0" || display.textContent.length === 1) {
        display.textContent = "0";
        return;}
    display.textContent = display.textContent.slice(0, -1); 
})

decimalButton.addEventListener('click', () => {
    const currentNumber = display.textContent.split(/[+\-*/]/).pop();
    if (currentNumber.includes(".")) return;
    if (currentNumber === "" ) display.textContent += "0";
    display.textContent += ".";
})

equalsButton.addEventListener('click', evaluate);



