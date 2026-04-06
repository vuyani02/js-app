'use strict';

const MIN = -100;
const MAX = 100;

let count = 0;

const countEl = document.getElementById('count');
const statusEl = document.getElementById('status');
const btnIncrement = document.getElementById('btn-increment');
const btnDecrement = document.getElementById('btn-decrement');
const btnReset = document.getElementById('btn-reset');

function updateDisplay() {
  countEl.textContent = count;
  countEl.className = 'count ' + (count > 0 ? 'positive' : count < 0 ? 'negative' : 'zero');

  btnIncrement.disabled = count >= MAX;
  btnDecrement.disabled = count <= MIN;

  if (count >= MAX) {
    statusEl.textContent = `Maximum reached (${MAX})`;
  } else if (count <= MIN) {
    statusEl.textContent = `Minimum reached (${MIN})`;
  } else {
    statusEl.textContent = '';
  }
}

function increment() {
  if (count < MAX) {
    count += 1;
    updateDisplay();
  }
}

function decrement() {
  if (count > MIN) {
    count -= 1;
    updateDisplay();
  }
}

function reset() {
  count = 0;
  updateDisplay();
}

btnIncrement.addEventListener('click', increment);
btnDecrement.addEventListener('click', decrement);
btnReset.addEventListener('click', reset);

updateDisplay();

if (typeof module !== 'undefined') {
  module.exports = { increment, decrement, reset, getCount: () => count };
}
