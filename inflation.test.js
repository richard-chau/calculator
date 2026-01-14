const CalculatorLogic = require('./core_logic');

describe('Inflation Calculator Logic', () => {
    test('calculates inflation correctly', () => {
        const res = CalculatorLogic.calculateInflation(100, 10, 3);
        expect(res.finalValue).toBeCloseTo(134.39, 2);
        expect(res.cumulativeInflation).toBeCloseTo(34.39, 2);
    });
});
