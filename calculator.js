function add(a,b){
    return a+b;
}
function subtract(a,b){
    return a-b;
}
function multiply(a,b){
    return a*b;
}
function divide(a,b){
    return a/b;
}

function operate(a,b,operator){
    switch (operator) {
        case "+":
            result = add(a,b);
            break;
        case "-":
            result = subtract(a,b);
            break;
        case "*":
            result = multiply(a,b);
            break;
        case "/":
            result = divide(a,b);
            break;
        default:
            break;
    }
    return result;
}

function stripLeadingZeros(numStr){
    // hack to remove leading zeros, e.g.
    // "00804" -> "804"
    return Number(numStr).toString();
}

function updateCalculation(input,state){
    /* 
        Updates the string later shown on calculator screen
        Returns new update "state" to be used for later inputs

        States: 
        - Init mode: ignore operator, remain in init,
        react to digit, switch to left
        - Result mode: after equal is pressed from right mode,
        evaluate calculation and store in left,
        overwrite left variable when another digit is pressed
        - Left mode: all new digits are added to left, if operator is added, 
        add operator to operator variable and switch to operator mode
        - Operator mode: when operator entered, update operator variable,
        remain in operator mode, 
        when digit is entered, add digit to right variable 
        and switch to right mode
        - Right mode: ignore all operator input,
        when digit is entered, add digit to right variable
        - leftDec, rightDec: left or right 

    */

    /*
        TO-DO:
            - make sure 0 cannot be leading digit
                - idea: automatically strip leading 0s from string
            - test more input combinations
            - add state for division by zero
            - how to refactor for legibility
                - first check input, or check mode? decision tree?
                - perhaps keep the switch mode statement BUT
                    - add input==='=' and input==='Clear' for every case
                    - this avoids the confusion of the current tree
            - LATER: add decimal point functionality
    */
    console.log(`in func mode: ${state}`);

    let newState = '';
    switch (state) {
        case 'init':
            console.log('in function: init if');
            if(isDigit(input)){
                left = input;
                newState = 'left';
            }   
            else if (isOperator(input)) {
                newState = 'left';
            } 
            else if(input==='=') {
                newState = 'left';
            }
            else if(input==='.') {
                left = '0' + input;
                newState = 'leftDec';
            }

            break;

        case 'result':
            if(isDigit(input)){
                left = input;
                newState = 'left';
            }
            else if(isOperator(input)){
                operator = input;
                newState = 'operator';
            }
            else if(input==='=') {
                newState = 'result';
            }
            else if(input==='.') {
                left = '0' + input;
                newState = 'leftDec';
            }

            break;

        case 'left':
            console.log('in function: left if');
            if(isDigit(input)){
                left = left + input;
                newState = 'left';
            }   
            else if (isOperator(input)) {
                operator = input;
                newState = 'operator';
            } 
            else if(input==='=') {
                newState = 'left';
            }
            else if(input==='.'){
                left = left + input;
                newState = 'leftDec';
            }

            break;

        case 'leftDec':
            if(isDigit(input)){
                left = left + input;
                newState = 'leftDec';
            }   
            else if (isOperator(input)) {
                operator = input;
                newState = 'operator';
            } 
            else if(input==='=') {
                newState = 'leftDec';
            }
            else if(input==='.'){
                newState = 'leftDec';
            }

            break;            

        case 'operator':
            console.log('in function: operator if');
            if(isDigit(input)){
                right = input;
                newState = 'right';
            }   
            else if (isOperator(input)) {
                operator = input;
                newState = 'operator';
            }
            else if(input==='=') {
                newState = 'operator';
            }
            else if(input==='.') {
                right = '0' + input;
                newState = 'rightDec';
            }
            break;

        case 'right':
            console.log('in function: right if');
            if(isDigit(input)){
                right = right + input;
                newState = 'right';
            }   
            else if (isOperator(input)) {
                newState = 'right';
            } 
            else if(input==='=') {
                newState = calculatorEquals(newState);
            }
            else if(input==='.') {
                right = right + input;
                newState = 'rightDec';
            }
            break;

        case 'rightDec':
            if(isDigit(input)){
                right = right + input;
                newState = 'rightDec';
            }   
            else if (isOperator(input)) {
                newState = 'right';
            } 
            else if(input==='=') {
                newState = calculatorEquals(newState);
            }
            else if(input==='.') {
                newState = 'rightDec';
            }
            break;


        default:
            console.log('invalid mode/debug!');
            break;

    }

    return newState;
}

function calculatorEquals() {
    if (operator == '/' && right === '0') {
        alert('div by zero!');
        clearCalculation();
        newState = 'init';
    }
    else {
        left = operate(Number(left), Number(right), operator);
        operator = '';
        right = '';
        newState = 'result';
    }
    return newState;
}

function isDigit(input) {
    return ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].includes(input);
}

function isOperator(input) {
    return ['+', '-', '*', '/'].includes(input);
}

function updateDisplay(left,operator,right){
    return display.innerText=left+operator+right;
}

function clearCalculation(){
    left = '';
    operator = '';
    right = '';
}

function undo(){
    if (stateLog.length>1){
        console.log(`inside undo(), stateLog.length>1`);
        console.log(`stateLog.length: ${stateLog.length}`);
        stateLog = stateLog.slice(0,-1);
        console.log(`stateLog.length after slice: ${stateLog.length}`);
        prevState = stateLog.at(-1);
        state = prevState.state;
        left = prevState.left;
        operator = prevState.operator;
        right = prevState.right;
    }
}

let left = '';
let operator = ''; 
let right = '';

let state = 'init';

let stateLog = [{
    state,
    left,
    operator ,
    right,
    },
];

const display = document.querySelector('#display p');
const buttonsDigit = document.getElementById('digits');
const buttonsOperator = document.getElementById('operators');

const buttons = document.querySelectorAll('#button-container button:not(#button-undo):not(#button-clear)');
const buttonUndo = document.querySelector('#button-undo');
const buttonClear = document.querySelector('#button-clear');

for (const button of buttons){
    button.addEventListener('click', () => {
        //console.log(`mode before updateCalculation ${state}`);
        state = updateCalculation(button.innerText,state);
        stateLog.push({
            state,
            left,
            operator,
            right
        });
        //console.log(`state log BEGIN`);
        //console.log(stateLog);
        //console.log(`state log END`)
        //console.log(`mode after updateCalculation ${state}`);
        updateDisplay(left,operator,right);
    });
}

buttonUndo.addEventListener('click', () => {
    undo();
    updateDisplay(left,operator,right);
});

buttonClear.addEventListener('click', () => {
    clearCalculation();
    newState = 'init';
    stateLog.push({
            state: newState,
            left,
            operator,
            right
        });
    updateDisplay(left,operator,right);
});
