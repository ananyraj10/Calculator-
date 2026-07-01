// Get display element
const display = document.getElementById('display');

// State variables
let currentInput = '';
let previousInput = '';
let operator = null;
let shouldResetDisplay = false;

// Add event listeners to all buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        const value = button.dataset.value;
        
        if (value === 'C') {
            clearCalculator();
        } else if (value === '±') {
            toggleSign();
        } else if (value === '=') {
            calculateResult();
        } else if (['+', '-', '*', '/', '%'].includes(value)) {
            setOperator(value);
        } else {
            appendNumber(value);
        }
        
        updateDisplay();
    });
});

// Keyboard support
document.addEventListener('keydown', (e) => {
    const key = e.key;
    
    if (key >= '0' && key <= '9') {
        appendNumber(key);
        updateDisplay();
    } else if (key === '.') {
        appendNumber('.');
        updateDisplay();
    } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        calculateResult();
        updateDisplay();
    } else if (key === 'Backspace') {
        if (display.value.length > 1) {
            display.value = display.value.slice(0, -1);
            currentInput = display.value;
        } else {
            display.value = '0';
            currentInput = '';
        }
    } else if (key === 'Escape') {
        clearCalculator();
        updateDisplay();
    } else if (['+', '-', '*', '/', '%'].includes(key)) {
        setOperator(key);
        updateDisplay();
    }
});

// Functions
function appendNumber(value) {
    if (shouldResetDisplay) {
        display.value = '';
        shouldResetDisplay = false;
    }
    
    if (value === '.' && display.value.includes('.')) {
        return;
    }
    
    if (display.value === '0' && value !== '.') {
        display.value = value;
    } else {
        display.value += value;
    }
    
    currentInput = display.value;
}

function setOperator(op) {
    if (currentInput === '' && previousInput === '') return;
    
    if (previousInput !== '' && !shouldResetDisplay) {
        calculateResult();
    }
    
    operator = op;
    previousInput = display.value;
    shouldResetDisplay = true;
}

function calculateResult() {
    if (operator === null || previousInput === '' || currentInput === '') {
        return;
    }
    
    const num1 = parseFloat(previousInput);
    const num2 = parseFloat(display.value);
    
    if (isNaN(num1) || isNaN(num2)) return;
    
    let result;
    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                display.value = 'Error';
                resetState();
                return;
            }
            result = num1 / num2;
            break;
        case '%':
            result = num1 % num2;
            break;
        default:
            return;
    }
    
    // Round to avoid floating point issues
    result = Math.round(result * 1000000) / 1000000;
    
    display.value = String(result);
    currentInput = display.value;
    previousInput = '';
    operator = null;
    shouldResetDisplay = true;
}

function clearCalculator() {
    display.value = '0';
    currentInput = '';
    previousInput = '';
    operator = null;
    shouldResetDisplay = false;
}

function toggleSign() {
    if (display.value === '0' || display.value === '') return;
    
    if (display.value.startsWith('-')) {
        display.value = display.value.slice(1);
    } else {
        display.value = '-' + display.value;
    }
    currentInput = display.value;
}

function resetState() {
    currentInput = '';
    previousInput = '';
    operator = null;
    shouldResetDisplay = true;
}

function updateDisplay() {
    if (display.value === '') {
        display.value = '0';
    }
}