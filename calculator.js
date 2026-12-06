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

function updateCalculation(input,mode){
    /* 
        Updates the string later shown on calculator screen
        Returns new update "mode" to be used for later inputs

        Modes: 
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
    console.log(`in func mode: ${mode}`);

    let newMode = '';
    switch (mode) {
        case 'init':
            console.log('in function: init if');
            if(isDigit(input)){
                left = input;
                newMode = 'left';
            }   
            else if (isOperator(input)) {
                newMode = 'left';
            } 
            else if(input=='=') {
                newMode = 'left';
            }
            else if(input=='Clear') {
                clearCalculation();
                newMode = 'init';
            }
            break;

        case 'result':
            if(isDigit(input)){
                left = input;
                newMode = 'left';
            }
            else if(isOperator(input)){
                operator = input;
                newMode = 'operator';
            }
            else if(input=='=') {
                newMode = 'result';
            }
            else if(input=='Clear') {
                clearCalculation();
                newMode = 'init';
            }
            break;

        case 'left':
            console.log('in function: left if');
            if(isDigit(input)){
                left = left + input;
                newMode = 'left';
            }   
            else if (isOperator(input)) {
                operator = input;
                newMode = 'operator';
            } 
            else if(input=='=') {
                newMode = 'left';
            }
            else if(input=='Clear') {
                clearCalculation();
                newMode = 'init';
            }
            break;

        case 'operator':
            console.log('in function: operator if');
            if(isDigit(input)){
                right = input;
                newMode = 'right';
            }   
            else if (isOperator(input)) {
                operator = input;
                newMode = 'operator';
            }
            else if(input=='=') {
                newMode = 'operator';
            }
            else if(input=='Clear') {
                clearCalculation();
                newMode = 'init';
            }
            break;

        case 'right':
            console.log('in function: right if');
            if(isDigit(input)){
                right = right + input;
                newMode = 'right';
            }   
            else if (isOperator(input)) {
                newMode = 'right';
            } 
            else if(input=='=') {
                console.log(`div caught. operator is ${operator}`);
                console.log(`div caught. right is ${right}`);
                if(operator=='/' && right==='0'){
                    alert('nope');
                    clearCalculation();
                    newMode = 'init';
                } 
                else {
                    left = operate(Number(left),Number(right),operator);
                    operator = '';
                    right = '';
                    newMode = 'result';
                }
            }
            else if(input=='Clear') {
                clearCalculation();
                newMode = 'init';
            }
            break;

        default:
            console.log('invalid mode/debug!');
            break;

    }

    return newMode;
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
    console.log('here!!');
    left = '';
    operator = '';
    right = '';
}

let left = '';
let operator = ''; 
let right = '';

let mode = 'init';

const display = document.querySelector('#display p');
const buttonsDigit = document.getElementById('digits');
const buttonsOperator = document.getElementById('operators');

const buttons = document.querySelectorAll('#buttonContainer button');

for (const button of buttons){
    button.addEventListener('click', () => {
        console.log(`mode before updateCalculation ${mode}`);
        mode = updateCalculation(button.innerText,mode);
        console.log(`mode after updateCalculation ${mode}`);
        console.log(left+operator+right);
        updateDisplay(left,operator,right);
    });
/*     button.addEventListener('click', ()=>alert(button.innerText));
 */}

/* for (const button of buttonsDigit.getElementsByTagName('button')){
    console.log(button);
    button.addEventListener('click',()=>{
        mode = updateCalculation(button.innerText,mode);
    });
} */
/* 
for (const button of buttonsOperator.getElementsByTagName('button')){
    console.log(button);
    button.addEventListener('click',()=>{
        mode = updateCalculation(button.innerText,mode);
    }
} */