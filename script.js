const display = document.getElementById('display');
const buttonGrid = document.getElementById('buttonGrid');
const historyList = document.getElementById('historyList');

let currentValue = '0';
let previousValue = null;
let currentOperator = null;
let shouldResetDisplay = false;
const calculationHistory = [];

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) return 'Error';
  return a / b;
}

function updateDisplay() {
  display.textContent = currentValue;
}

function clearCalculator() {
  currentValue = '0';
  previousValue = null;
  currentOperator = null;
  shouldResetDisplay = false;
  updateDisplay();
}

function appendNumber(number) {
  if (shouldResetDisplay || currentValue === '0') {
    currentValue = number;
    shouldResetDisplay = false;
  } else if (number === '.' && currentValue.includes('.')) {
    return;
  } else {
    currentValue += number;
  }
  updateDisplay();
}

function chooseOperator(operator) {
  if (currentOperator && !shouldResetDisplay) {
    compute();
  }
  previousValue = currentValue;
  currentOperator = operator;
  shouldResetDisplay = true;
}

function compute() {
  if (!currentOperator || previousValue === null) return;

  const a = parseFloat(previousValue);
  const b = parseFloat(currentValue);
  let result;

  if (currentOperator === 'add') result = add(a, b);
  if (currentOperator === 'subtract') result = subtract(a, b);
  if (currentOperator === 'multiply') result = multiply(a, b);
  if (currentOperator === 'divide') result = divide(a, b);

  const formattedResult = result === 'Error' ? 'Error' : String(parseFloat(result.toFixed(8)));
  saveHistory(previousValue, currentValue, currentOperator, formattedResult);
  currentValue = formattedResult;
  currentOperator = null;
  previousValue = null;
  shouldResetDisplay = true;
  updateDisplay();
}

function saveHistory(firstValue, secondValue, operation, result) {
  calculationHistory.unshift({ firstValue, secondValue, operation, result });
  renderHistory();
}

function renderHistory() {
  historyList.innerHTML = '';
  if (calculationHistory.length === 0) {
    const emptyItem = document.createElement('li');
    emptyItem.textContent = 'No calculations yet.';
    emptyItem.className = 'history-empty';
    historyList.append(emptyItem);
    return;
  }

  calculationHistory.forEach(record => {
    const item = document.createElement('li');
    const symbol = {
      add: '+',
      subtract: '−',
      multiply: '×',
      divide: '÷'
    }[record.operation] || '?';
    item.textContent = `${record.firstValue} ${symbol} ${record.secondValue} = ${record.result}`;
    historyList.append(item);
  });
}

buttonGrid.addEventListener('click', event => {
  const number = event.target.dataset.number;
  const action = event.target.dataset.action;

  if (!event.target.matches('button')) return;
  if (number !== undefined) {
    appendNumber(number);
    return;
  }

  if (action === 'clear') {
    clearCalculator();
    return;
  }

  if (action === 'equals') {
    compute();
    return;
  }

  if (['add', 'subtract', 'multiply', 'divide'].includes(action)) {
    chooseOperator(action);
  }
});

clearCalculator();
renderHistory();
