let current = '';
let expression = '';
let justCalculated = false;

const resultEl = document.getElementById('result');
const exprEl   = document.getElementById('expression');

function updateDisplay(val) {
  resultEl.textContent = val || '0';
}

function inputNum(n) {
  if (justCalculated) { current = ''; expression = ''; justCalculated = false; }
  current += n;
  expression += n;
  exprEl.textContent = expression;
  updateDisplay(current);
}

function inputDot() {
  const parts = current.split(/[\+\-\*\/]/);
  if (parts[parts.length - 1].includes('.')) return;
  current += '.';
  expression += '.';
  exprEl.textContent = expression;
  updateDisplay(current);
}

function inputOp(op) {
  justCalculated = false;
  if (/[\+\-\*\/]$/.test(expression)) {
    expression = expression.slice(0, -1);
    current = current.slice(0, -1);
  }
  current += op;
  expression += op;
  exprEl.textContent = expression.replace(/\*/g,'×').replace(/\//g,'÷');
  updateDisplay(current.slice(0, -1) || '0');
}

function calculate() {
  if (!current) return;
  try {
    const evalExpr = expression.replace(/(\d+\.?\d*)%/g, '($1/100)');
    const res = Function('"use strict"; return (' + evalExpr + ')')();
    const formatted = parseFloat(res.toFixed(10)).toString();
    exprEl.textContent = expression + ' =';
    updateDisplay(formatted);
    current = formatted;
    expression = formatted;
    justCalculated = true;
  } catch {
    updateDisplay('Error');
    current = ''; expression = '';
  }
}

function clearAll() {
  current = ''; expression = '';
  justCalculated = false;
  exprEl.textContent = '';
  updateDisplay('0');
}

function deleteLast() {
  if (justCalculated) { clearAll(); return; }
  current = current.slice(0, -1);
  expression = expression.slice(0, -1);
  exprEl.textContent = expression;
  updateDisplay(current || '0');
}

document.addEventListener('keydown', e => {
  if (e.key >= '0' && e.key <= '9') inputNum(e.key);
  else if (e.key === '.') inputDot();
  else if (e.key === '+') inputOp('+');
  else if (e.key === '-') inputOp('-');
  else if (e.key === '*') inputOp('*');
  else if (e.key === '/') { e.preventDefault(); inputOp('/'); }
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Backspace') deleteLast();
  else if (e.key === 'Escape') clearAll();
});