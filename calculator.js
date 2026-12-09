import { MultisignThree } from "./pleccative.js";

/*
    Calculator logic
*/

function operate(a,b,operator){
    switch (operator) {
        case "+":
            result = a.add(b);
            break;
        case "-":
            result = a.add(new MultisignThree(b,2));
            break;
        case "|":
            result = a.add(new MultisignThree(b,3));
            break;
        case "*":
            result = a.mul(b);
            break;
        case "/":
            result = a.mul(b.inverse());
            break;
        default:
            break;
    }
    return result;
}

function isDigit(input) {
    return ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].includes(input);
}

function isOperator(input) {
    return ['+', '-', ',', '*', '/'].includes(input);
}

function stripLeadingZeros(numStr){
    // hack to remove leading zeros, e.g.
    // "00804" -> "804"
    return Number(numStr).toString();
}

function updateCalculation(input){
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
    

    let newState = '';
    let newCalculator = {};
    let {state, left, operator, right} = calculator;
    switch (state) {
        case 'init':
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
                newState = 'result';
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


        case 'resultDec':
            if(isDigit(input)){
                newState = 'resultDec';
            }
            else if(isOperator(input)){
                operator = input;
                newState = 'operator';
            }
            else if(input==='=') {
                newState = 'result';
            }
            else if(input==='.') {
                newState = 'resultDec';
            }

            break;

        case 'left':
            if(isDigit(input)){
                left = stripLeadingZeros(left + input);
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
                right = stripLeadingZeros(right + input);
                newState = 'right';
            }   
            else if (isOperator(input)) {
                newState = 'right';
            } 
            else if(input==='=') {
                ({state, left, operator, right} = calculatorEquals());
                newState = state;
                console.log(right);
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
                ({state, left, operator, right} = calculatorEquals());
                newState = state;
            }
            else if(input==='.') {
                newState = 'rightDec';
            }
            break;


        default:
            console.log('invalid mode/debug!');
            break;

    }

    return {state: newState, left, operator, right};
}

function isModified(newCalculator,oldCalculator){
    let isModifiedFlag = false;
    for(const [key, value] of Object.entries(newCalculator)){
        if(value !== oldCalculator[key]){
            console.log('is modified');
            isModifiedFlag = true;
        }
    }
    return isModifiedFlag;
}

/*
    String to MultisignThree conversion
*/

function stringToCalculation(str){
    // Look for operator starting from the right
    const operatorChars = ['+','-','|','*','/'];
    const indexList = operatorChars.map(char => {
        str.lastIndexOf(char);
    });
    const operatorInd = Math.max(indexList);
    const operator = str[operatorInd];
    // Right number
    const rightNum = MultisignThree(Number(str.slice(operatorInd)),1);
    // Left number 
    let leftStr = str.slice(0,operatorInd);
    let leftNum;
    if (!operatorChars.includes(leftStr[0])){
        leftNum = MultisignThree(Number(leftStr),1);
    } else {
        const leftMag = Number(str.slice(1,operatorInd));
        switch (leftStr[0]) {
            case '-':
                leftNum = MultisignThree(leftMag,2);
                break;
            case '|':
                leftNum = MultisignThree(leftMag,3);
                break;
            default:
                console.log('String to MultisignThree conversion failed');
                break;
        }
    }
    return {a: leftNum, b: rightNum, operator: operator};
}


/*
    Special operations
*/

function calculatorEquals() {
    let {state, left, operator, right} = calculator;
    if (operator === '/' && right === '0') {
        alert('div by zero!');
        clearCalculation();
        state = 'init';
    }
    else {
        console.log('doing calculation');
        left = operate(Number(left), Number(right), operator);
        operator = '';
        right = '';
        if(Number.isInteger(left)){
            state = 'result';
        } else {
            state = 'resultDec';
        }
    }
    console.log({state, left, operator, right});
    return {state, left, operator, right};
}

function clearCalculation(){
    calculator.state = 'init';
    calculator.left = '';
    calculator.operator = '';
    calculator.right = '';
}

function undo(){
    if (calculatorLog.length>1){
        calculatorLog = calculatorLog.slice(0,-1);
        calculator = {...calculatorLog.at(-1)};
    }
}

/*
    Visual display
*/

function updateDisplay(){

    let truncDec = 4;
    console.log(`in update func ${calculator.state}`);
    if (calculator.state==='resultDec'){
        console.log('inhere');
        calculator.left = Number(calculator.left).toPrecision(truncDec);
    }
    
    return display.innerText = calculator.left +
    calculator.operator +
    calculator.right;
}

/*
    Initial state
*/

let calculator = {
    state : 'init',
    left : '',
    operator : '',
    right : '',
};

let calculatorLog = [calculator];

const display = document.querySelector('#display p');
const buttonsDigit = document.getElementById('digits');
const buttonsOperator = document.getElementById('operators');

const buttons = document.querySelectorAll('#button-container button:not(#button-undo):not(#button-clear)');
const buttonUndo = document.querySelector('#button-undo');
const buttonClear = document.querySelector('#button-clear');
console.log(`state ${calculator.state}`);
console.log(`left ${calculator.left}`);
console.log(`operator ${calculator.operator}`);
console.log(`right ${calculator.right}`);
for (const button of buttons){
    button.addEventListener('click', () => {
        let newCalculator = {...updateCalculation(button.innerText)}
        if(isModified(newCalculator,calculator)){
            // This handles leading zeros
            // The update function just strips them
            // Perform no state update so that undo() only
            // undoes the steps before the spurious zeros
            calculator = newCalculator;
            calculatorLog.push({...calculator});
        }
        updateDisplay();
    });
}

buttonUndo.addEventListener('click', () => {
    undo(); // walks back one step in calculatorLog
    updateDisplay();
});

buttonClear.addEventListener('click', () => {
    clearCalculation();
    calculatorLog.push({...calculator});
    updateDisplay();
});
