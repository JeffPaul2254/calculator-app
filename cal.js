
const display = document.getElementById("display");
const operators = "+-*/";
let lastInputIsOp = false;

function appendToDisplay(input) {

    if(display.value === "error") {
        display.value = "";
    }

    const lastChar = display.value.slice(-1);

    if (operators.includes(input)) {
        if (display.value === "" || lastInputIsOp) {
            return;
        }
        lastInputIsOp = true;
        display.value += input;
        return;
    }
     if (input === ".") {
        const parts = display.value.split(/[+\-*/]/);
        const currentNumber = parts[parts.length - 1];

        if (currentNumber.includes(".")) {
            return;
        }
    }

    lastInputIsOp = false;
    display.value += input;
}

function calculate() {
    if (display.value === "" || lastInputIsOp) return;

    let numbers = display.value.split(/[+\-*/]/);
    let operatorsUsed = display.value.match(/[+\-*/]/g);

    numbers = numbers.map(Number);

    if (!operatorsUsed) {
        display.value = numbers[0];
        return;
    }

    let result = numbers[0];

    for (let i = 0; i < operatorsUsed.length; i++) {

        let nextNumber = numbers[i + 1];
        let operator = operatorsUsed[i];

        switch (operator) {
            case "+":
                result = result + nextNumber;
                break;
            case "-":
                result = result - nextNumber;
                break;
            case "*":
                result = result * nextNumber;
                break;
            case "/":
                if (nextNumber === 0) {
                    display.value = "error";
                    return;
                }
                result = result / nextNumber;
                break;
        }
    }

    display.value = result;
    lastInputIsOp = false;
}

function clearDisplay() {
    display.value = "";
}

document.addEventListener("keydown", function(event) {
    const key = event.key;

    if ("0123456789+-*/.".includes(key)) {
        appendToDisplay(key);
    }
    if (key === "Enter") {
        event.preventDefault(); 
        calculate();
    }
    if (key === "Backspace") {
        display.value = display.value.slice(0, -1);
    }
    if (key === "Escape") {
        clearDisplay();
    }
});