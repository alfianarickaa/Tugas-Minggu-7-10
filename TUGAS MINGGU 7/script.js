// Variabel
let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
    document.getElementById('display').value = currentInput;
}

function appendNumber(num) {
    if (shouldResetDisplay) {
        currentInput = '';
        shouldResetDisplay = false;
    }
    if (currentInput === '0' && num !== '.') {
        currentInput = num;
    } else {
        currentInput += num;
    }
    updateDisplay();
}

function appendDot() {
    if (shouldResetDisplay) {
        currentInput = '0';
        shouldResetDisplay = false;
    }
    if (!currentInput.includes('.')) {
        currentInput += '.';
    }
    updateDisplay();
}

function appendOperator(op) {
    if (operator !== null && !shouldResetDisplay) {
        calculate();
    }
    previousInput = currentInput;
    operator = op;
    shouldResetDisplay = true;
}

// FUNGSI PERSEN (%) YANG BENER
function calculatePercent() {
    let current = parseFloat(currentInput);
    
    if (isNaN(current)) return;
    
    // Jika ada operator (misal: 50 + 25%), hitung persen dari angka pertama
    if (operator !== null && previousInput !== '') {
        let prev = parseFloat(previousInput);
        let percentValue = prev * (current / 100);
        
        let result;
        switch (operator) {
            case '+':
                result = prev + percentValue;
                break;
            case '-':
                result = prev - percentValue;
                break;
            case '*':
                result = prev * (current / 100);
                break;
            case '/':
                result = prev / (current / 100);
                break;
            default:
                result = percentValue;
        }
        
        // Simpan ke riwayat
        addToHistory(`${prev} ${operator} ${current}% = ${result}`);
        
        currentInput = result.toString();
        operator = null;
        previousInput = '';
        shouldResetDisplay = true;
        updateDisplay();
    } 
    // Jika tidak ada operator, ubah angka jadi persen (bagi 100)
    else {
        let result = current / 100;
        addToHistory(`${current}% = ${result}`);
        currentInput = result.toString();
        updateDisplay();
    }
}

function calculate() {
    if (operator === null || shouldResetDisplay) return;
    
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    if (isNaN(prev) || isNaN(current)) return;
    
    let result;
    let opSymbol = '';
    
    switch (operator) {
        case '+':
            result = prev + current;
            opSymbol = '+';
            break;
        case '-':
            result = prev - current;
            opSymbol = '-';
            break;
        case '*':
            result = prev * current;
            opSymbol = '×';
            break;
        case '/':
            if (current === 0) {
                alert('Error: Tidak bisa membagi dengan 0!');
                clearDisplay();
                return;
            }
            result = prev / current;
            opSymbol = '÷';
            break;
        default:
            return;
    }
    
    // Format hasil
    if (Number.isInteger(result)) {
        result = result.toString();
    } else {
        result = parseFloat(result.toFixed(4)).toString();
    }
    
    addToHistory(`${previousInput} ${opSymbol} ${currentInput} = ${result}`);
    
    currentInput = result.toString();
    operator = null;
    previousInput = '';
    shouldResetDisplay = true;
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function deleteLast() {
    if (shouldResetDisplay) return;
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function addToHistory(text) {
    const historyDiv = document.getElementById('historyList');
    const item = document.createElement('div');
    item.className = 'history-item';
    item.textContent = text;
    historyDiv.prepend(item);
    
    while (historyDiv.children.length > 10) {
        historyDiv.removeChild(historyDiv.lastChild);
    }
}

// Keyboard support
document.addEventListener('keydown', function(e) {
    const key = e.key;
    if (key >= '0' && key <= '9') appendNumber(key);
    else if (key === '.') appendDot();
    else if (key === '+') appendOperator('+');
    else if (key === '-') appendOperator('-');
    else if (key === '*') appendOperator('*');
    else if (key === '/') appendOperator('/');
    else if (key === '%') calculatePercent();
    else if (key === 'Enter' || key === '=') calculate();
    else if (key === 'Escape') clearDisplay();
    else if (key === 'Backspace') deleteLast();
});

updateDisplay();