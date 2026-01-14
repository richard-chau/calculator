/**
 * @jest-environment jsdom
 */

const fs = require('fs');
const path = require('path');

// Helper to load the HTML file
const html = fs.readFileSync(path.resolve(__dirname, './scientific-calculator.html'), 'utf8');

describe('Calculator UI Smoke Test', () => {
  
  beforeEach(() => {
    // 1. Load HTML into the virtual DOM
    document.documentElement.innerHTML = html.toString();
    
    // 2. Load mathjs (needed for scientific calc)
    window.math = require('mathjs');

    // 3. Load and execute the script
    jest.resetModules();
    require('./script.js'); 
  });

  test('User can perform a basic addition: 7 + 5 = 12', () => {
    // 1. Get Elements
    const display = document.getElementById('sciOutPut');
    // Note: Scientific calc buttons use onclick, not data-val. 
    // We can select them by text content or simulated calls.
    
    // 2. Simulate User Interaction
    window.calc.input('7');
    expect(display.value).toBe('7');

    window.calc.cmd('+');
    window.calc.input('5');
    expect(display.value).toBe('7+5');

    window.calc.solve();
    
    // 3. Verify Final Result
    expect(display.value).toBe('12');
  });

  test('Clear button resets the display', () => {
    const display = document.getElementById('sciOutPut');
    window.calc.input('1');
    expect(display.value).toBe('1');

    window.calc.cmd('AC');
    expect(display.value).toBe('0');
  });
});
