const previousOperandText = document.getElementById('previousOperand');
const currentOperandText = document.getElementById('currentOperand');
const themeToggle = document.getElementById('themeToggle');

let currentOperand = '0';
let previousOperand = '';
let operation = undefined;
let shouldResetScreen = false;

// Theme Toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
});

function clear() {
    currentOperand = '0';
    previousOperand = '';
    operation = undefined;
    shouldResetScreen = false;
    updateDisplay();
}

function deleteNumber() {
    if (shouldResetScreen) return;
    if (currentOperand.length === 1 || (currentOperand.length === 2 && currentOperand.startsWith('-'))) {
        currentOperand = '0';
    } else {
        currentOperand = currentOperand.slice(0, -1);
    }
    updateDisplay();
}

function appendNumber(number) {
    if (shouldResetScreen) {
        currentOperand = '';
        shouldResetScreen = false;
    }
    if (number === '.' && currentOperand.includes('.')) return;
    if (currentOperand === '0' && number !== '.') {
        currentOperand = number;
    } else {
        if (currentOperand.length < 15) {
            currentOperand += number;
        }
    }
    updateDisplay();
}

function chooseOperation(op) {
    if (currentOperand === '') return;
    if (previousOperand !== '' && !shouldResetScreen) {
        compute();
    }
    operation = op;
    previousOperand = `${currentOperand} ${operation}`;
    shouldResetScreen = true;
    updateDisplay();
}

function compute() {
    let result;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '−':
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '÷':
            if (current === 0) {
                currentOperand = 'Error';
                previousOperand = '';
                operation = undefined;
                shouldResetScreen = true;
                updateDisplay();
                return;
            }
            result = prev / current;
            break;
        case '%':
            result = prev % current;
            break;
        default:
            return;
    }

    // Round floating point inaccuracies
    result = Math.round(result * 1000000000) / 1000000000;
    currentOperand = result.toString();
    operation = undefined;
    previousOperand = '';
    shouldResetScreen = true;
    updateDisplay();
}

function formatDisplayNumber(number) {
    if (number === 'Error' || number === '') return number;
    const stringNumber = number.toString();
    const integerDigits = parseFloat(stringNumber.split('.')[0]);
    const decimalDigits = stringNumber.split('.')[1];
    let integerDisplay;
    if (isNaN(integerDigits)) {
        integerDisplay = '';
    } else {
        integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
    }
    if (decimalDigits != null) {
        return `${integerDisplay}.${decimalDigits}`;
    } else {
        return integerDisplay;
    }
}

function updateDisplay() {
    currentOperandText.innerText = formatDisplayNumber(currentOperand);
    previousOperandText.innerText = previousOperand;
}

// Button Click Event Listeners
document.querySelectorAll('[data-number]').forEach(button => {
    button.addEventListener('click', () => {
        appendNumber(button.dataset.number);
    });
});

document.querySelectorAll('[data-operator]').forEach(button => {
    button.addEventListener('click', () => {
        chooseOperation(button.dataset.operator);
    });
});

document.querySelector('[data-action="equals"]').addEventListener('click', () => {
    compute();
});

document.querySelector('[data-action="clear"]').addEventListener('click', () => {
    clear();
});

document.querySelector('[data-action="delete"]').addEventListener('click', () => {
    deleteNumber();
});

// Keyboard Support (Bonus Task)
window.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
    if (e.key === '.') appendNumber('.');
    if (e.key === '=' || e.key === 'Enter') {
        e.preventDefault();
        compute();
    }
    if (e.key === 'Backspace') deleteNumber();
    if (e.key === 'Escape') clear();
    if (e.key === '+') chooseOperation('+');
    if (e.key === '-') chooseOperation('−');
    if (e.key === '*') chooseOperation('×');
    if (e.key === '/') {
        e.preventDefault();
        chooseOperation('÷');
    }
    if (e.key === '%') chooseOperation('%');
});

updateDisplay();