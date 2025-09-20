let body = document.querySelector('body');
let input = document.querySelector('#input');
let output = document.querySelector('#output');
let numBtns = document.querySelectorAll('.num');
let operatorBtns = document.querySelectorAll('.operator');
let deleteBtn = document.getElementById('delete-btn');
let dotBtn = document.getElementById('dot-btn');
let cBtn = document.getElementById('c-btn');
let signBtn = document.getElementById('sign-btn');
let percent = document.getElementById('percent-btn');

let operatorSaver = null;
let num1 = '';
let num2 = '';

body.addEventListener('keydown', keyBoardClickHandler);

for (let num of numBtns) {
    num.addEventListener('mousedown', numMouseClickHandler);
}

for (operator of operatorBtns) {
    operator.addEventListener('mousedown', operatorMouseHanadler)
}

deleteBtn.addEventListener('mousedown', operatorMouseHanadler);
dotBtn.addEventListener('mousedown', operatorMouseHanadler);
cBtn.addEventListener('mousedown', operatorMouseHanadler);
signBtn.addEventListener('mousedown', operatorMouseHanadler);

function keyBoardClickHandler(event) {    
    // num
    if (/^[0-9]$/.test(event.key) || /^Numpad[0-9]$/.test(event.key)) {
        numClickHandler(event);
        return;  
    } else {
        // operator
        operatorClickHandler(event);   
    }
}

function numClickHandler(event) {
    for (let num of numBtns) {
        if (event.key == num.textContent) {
            if (input.textContent == '0') {
                input.textContent = num.textContent;
            } else {
                input.textContent += num.textContent;
            }
            num2 += num.textContent;
            return;
        }
    }  
}

function operatorClickHandler(event) {
    // enter
    if (event.key == 'Enter') {
        enterHandler();
        return;
    }
    
    // backspace
    if (event.key == 'Backspace') {
        output.textContent = '';
        if (input.textContent.endsWith(' ')) {
            input.textContent = input.textContent.substring(0, input.textContent.length - 3);
            operatorSaver = null;
        } else {
            input.textContent = input.textContent.substring(0, input.textContent.length - 1);
            num2 = num2.substring(0, num2.length - 1);
        }
        if (num2 === '') num2 = '';
        return;
    }

    // dot 
    if (event.key == '.') {
        if (!num2.includes('.')) {
            if (input.textContent == '') {
                input.textContent += '0.';
                num2 = '0.';
            } else {
                input.textContent += '.';
                num2 += '.';
            }
        }
        return;
    }

    for (operator of operatorBtns) {
        if (event.key == operator.textContent) {
            if (input.textContent === '') return;
            if (num2 === '') return;

            input.textContent += ' ' + operator.textContent + ' ';
            num1 = num2;
            num2 = '';
            operatorSaver = operator.textContent;  
            return;
        }  
    }
}

function enterHandler() {
    if (input.textContent.substring(input.textContent.length - 1) === '.') {
        input.textContent = input.textContent.substring(0, input.textContent.length - 1);
    }
    
    if (!num1 || !num2 || !operatorSaver) return;
    
    num1 = Number(num1);
    num2 = Number(num2);
    
    let result;
    switch(operatorSaver) {
        case '/':
            result = num1 / num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '+':
            result = num1 + num2;
            break;
        case '%':
            result = num1 % num2;
            break; 
        default:
            return;                
    }   

    output.textContent = result;
    input.textContent = result;

    num1 = '';
    num2 = result.toString();
    operatorSaver = null;
}

function numMouseClickHandler(event) {
    if (input.textContent === '0') {
        input.textContent = event.target.textContent;
    } else {
        input.textContent += event.target.textContent;
    }
    num2 += event.target.textContent;  
    return;      
}

function operatorMouseHanadler(event) {
    // enter
    if (event.target.textContent === '=') {
        enterHandler();
        return;
    }

    //backspace
    if (event.target.id === 'delete-btn') {
        output.textContent = '';
        if (input.textContent.endsWith(' ')) {
            input.textContent = input.textContent.substring(0, input.textContent.length - 3);
            operatorSaver = null;
        } else {
            input.textContent = input.textContent.substring(0, input.textContent.length - 1);
            num2 = num2.substring(0, num2.length - 1);
            return;
        }
        console.log(num2);
        
    }
// 1 + 5
    // sign
    if (event.target.id === 'sign-btn') {
        if (input.textContent === '' || num2 === '' || num2 === '0') return;
        
        let signIndex;
        for (let i = 0; i < input.textContent.length; i++) {
            if (input.textContent.charAt(i) === ' ') {
                signIndex = i + 1;
            }
        }

        if (num2.startsWith('-')) {
            if (operatorSaver !== null) {
                input.textContent = input.textContent.substring(0, signIndex) + input.textContent.substring(signIndex + 1);
            } else {
                input.textContent = input.textContent.substring(1);
            }
            num2 = num2.substring(1);
        } else {
            if (operatorSaver !== null) {
                input.textContent = input.textContent.substring(0, signIndex) + '-' + input.textContent.substring(signIndex);
            } else {
                input.textContent = '-' + input.textContent;
            }
            num2 = '-' + num2;
        }
        return;
    }

    // dot
    if (event.target.id === 'dot-btn') {
        if (!num2.includes('.')) {
            if (input.textContent == '') {
                input.textContent += '0.';
                num2 = '0.';            
            } else {
                input.textContent += '.';
                num2 += '.';            
            }
            return;
        }
    }

    // c
    if (event.target.id === 'c-btn') {
        input.textContent = '';
        output.textContent = '';
        num1 = '';
        num2 = '';
        operatorSaver = null;
        return;
    }

    if (input.textContent === '') return;
    if (num2 === '') return;

    input.textContent += ' ' + event.target.textContent + ' ';
    num1 = num2;
    num2 = '';
    operatorSaver = event.target.textContent;
}