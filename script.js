// Variables used to build and store the calculation (e.g 5 + 3)
let firstNumber = '';
let secondNumber = '';
let mathOperator = '';

const display = document.querySelector('.display'); // Done
const numberButtons = document.querySelectorAll('.number'); // Done
const operatorButtons = document.querySelectorAll('.operator'); // Done
const clearButton = document.querySelector('.clear');
const equalsButton = document.querySelector('.equals'); // Done

// Listens for a click on EACH button
numberButtons.forEach(button => {
    button.addEventListener('click', handleClick);
});

operatorButtons.forEach(button => {
    button.addEventListener('click', handleClick);
})

// Button logic for Equals button
equalsButton.addEventListener('click', () => {

    const result = operate(firstNumber, secondNumber, mathOperator);

    display.textContent = result;

    firstNumber = result;
    secondNumber = '';
    mathOperator = '';
});

// Button logic for Clear (c) button
clearButton.addEventListener('click', clear)

function handleClick(event) {
    const value = event.target.textContent;

    if (event.target.classList.contains('number')) {

        if (mathOperator === '') {
            firstNumber += value;
            display.textContent = firstNumber;
        } else {
            secondNumber += value;
            display.textContent = secondNumber;
        }
        return;
    }

    if (event.target.classList.contains('operator')) {
        mathOperator = value;
        display.textContent = '';
        return;
    }
}

function add(a, b) {
    return Number(a) + Number(b);
}

function substract(a, b) {
    return Number(a) - Number(b);
}

function multiply() {
    return Number(a) * Number(b);
}

function divide() {
    return Number(a) / Number(b);
}

function clear() {
    firstNumber = '';
    secondNumber = '';
    mathOperator = '';
    display.textContent = '0'

}

function operate(a, b, operator) {
    if (operator === '+') {
        return add(a, b);
    }
    if (operator === '-') {
        return substract(a, b)
    }
    if (operator === '*') {
        return multiply(a, b)
    }
    if (operator === '÷') {
        return divide(a, b)
    }

}
