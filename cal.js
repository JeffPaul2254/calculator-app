
const display = document.getElementById("display");

function appendToDisplay(input) {
    display.value += input;
}

function calculate() {
    try {
        display.value = eval(display.value);
    }
    catch(error) {
        display.value = "error";
    }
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