// Variables used to build and store the calculation (e.g 5 + 3)
let firstNumber = '';
let secondNumber = '';
let mathOperator  = '';

const display = document.querySelector('.display');
const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const clearButton = document.querySelectorAll('.clear');
const equalsButton = document.querySelectorAll('.equals');

// Listens for a click on EACH button
numberButtons.forEach(button => {
    button.addEventListener('click', handleClick);
});

function handleClick(event){
    const value = event.target.textContent;

    if (!mathOperator) {
        firstNumber += value;
        display.textContent =  firstNumber;
    } else {
        secondNumber += value;
        display.textContent = secondNumber
    }
}


function add(a, b){

}

function substract() {

}

function multiply() {

}

function divide() {

}

function clear() {

}

function operate() {

}

