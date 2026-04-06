'use strict';

/**
 * Tests for counter logic in app.js.
 * The module exports are only available in a Node/Jest environment
 * (guarded by `typeof module !== 'undefined'`).
 */

// Provide minimal DOM stubs so app.js can be required
document.body.innerHTML = `
  <p id="count">0</p>
  <p id="status"></p>
  <button id="btn-increment"></button>
  <button id="btn-decrement"></button>
  <button id="btn-reset"></button>
`;

const { increment, decrement, reset, getCount } = require('../src/app');

describe('Counter', () => {
  beforeEach(() => {
    reset();
  });

  test('starts at 0', () => {
    expect(getCount()).toBe(0);
  });

  test('increment increases count by 1', () => {
    increment();
    expect(getCount()).toBe(1);
  });

  test('decrement decreases count by 1', () => {
    decrement();
    expect(getCount()).toBe(-1);
  });

  test('reset returns count to 0', () => {
    increment();
    increment();
    reset();
    expect(getCount()).toBe(0);
  });

  test('does not exceed MAX (100)', () => {
    for (let i = 0; i < 105; i++) increment();
    expect(getCount()).toBe(100);
  });

  test('does not go below MIN (-100)', () => {
    for (let i = 0; i < 105; i++) decrement();
    expect(getCount()).toBe(-100);
  });
});
