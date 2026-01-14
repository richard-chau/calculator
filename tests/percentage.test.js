const CalculatorLogic = require('../core_logic');

describe('Percentage Calculator Extensions', () => {
    test('calculates percent change correctly', () => {
        expect(CalculatorLogic.calculatePercentChange(100, 150)).toBe(50);
        expect(CalculatorLogic.calculatePercentChange(100, 50)).toBe(-50);
        expect(CalculatorLogic.calculatePercentChange(0, 100)).toBeNull();
    });

    test('calculates percent difference correctly', () => {
        // Difference between 10 and 20. Avg is 15. |10-20|/15 = 10/15 = 0.6667
        expect(CalculatorLogic.calculatePercentDifference(10, 20)).toBeCloseTo(66.67, 2);
    });
});
