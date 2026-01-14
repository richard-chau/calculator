const { calculate } = require('./core');
const CalculatorLogic = require('./core_logic');

describe('Calculator Core Logic', () => {
  
  // 1. Basic Arithmetic
  test('adds 1 + 2 to equal 3', () => {
    expect(calculate(1, 2, '+')).toBe(3);
  });

  test('subtracts 5 - 3 to equal 2', () => {
    expect(calculate(5, 3, '-')).toBe(2);
  });

  test('multiplies 4 * 3 to equal 12', () => {
    expect(calculate(4, 3, '*')).toBe(12);
  });

  test('divides 10 / 2 to equal 5', () => {
    expect(calculate(10, 2, '/')).toBe(5);
  });

  // 2. Handling String Inputs (UI typically sends strings)
  test('handles string inputs "10" / "2"', () => {
    expect(calculate('10', '2', '/')).toBe(5);
  });

  // 3. Edge Cases
  test('handles division by zero', () => {
    expect(calculate(5, 0, '/')).toBe("Error");
  });

  // 4. Floating Point Precision (The classic JS problem)
    test('calculateCalories', () => {
        const res = CalculatorLogic.calculateCalories(25, 'm', 5, 10, 160);
        expect(res.bmr).toBeCloseTo(1717, 0);
    });

    test('calculateIdealWeight', () => {
        const res = CalculatorLogic.calculateIdealWeight('m', 5, 10);
        expect(res.devine).toBeCloseTo(73.0, 1);
        expect(res.robinson).toBeCloseTo(71.0, 1);
        expect(res.miller).toBeCloseTo(70.3, 1);
        expect(res.hamwi).toBeCloseTo(75.0, 1);
    });

    test('calculateStandardDeviation', () => {
        const nums = [10, 2, 38, 23, 38, 23, 21];
        const res = CalculatorLogic.calculateStandardDeviation(nums);
        expect(res.count).toBe(7);
        expect(res.mean).toBeCloseTo(22.142857, 6);
    });

    test('calculateInterest', () => {
        const res = CalculatorLogic.calculateInterest(1000, 5, 1);
        expect(res.total).toBeCloseTo(1050, 0);
    });

    test('calculateInterestRate', () => {
        const res = CalculatorLogic.calculateInterestRate(1000, 1050, 1, 1);
        expect(res).toBeCloseTo(5.0, 1);
    });
});
