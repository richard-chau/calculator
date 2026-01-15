const CalculatorLogic = require('../core_logic');

describe('Currency Calculator Logic', () => {
    test('Convert 100 USD to EUR (0.92 rate)', () => {
        const res = CalculatorLogic.calculateCurrency(100, 1.0, 0.92);
        expect(res).toBeCloseTo(92, 2);
    });

    test('Convert 100 EUR to USD (0.92 to 1.0)', () => {
        const res = CalculatorLogic.calculateCurrency(100, 0.92, 1.0);
        expect(res).toBeCloseTo(108.70, 2);
    });

    test('Handle zero or null rates', () => {
        expect(CalculatorLogic.calculateCurrency(100, 0, 0.92)).toBe(0);
        expect(CalculatorLogic.calculateCurrency(100, 1.0, null)).toBe(0);
        expect(CalculatorLogic.calculateCurrency(NaN, 1.0, 0.92)).toBe(0);
    });
});
