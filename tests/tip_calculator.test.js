const CalculatorLogic = require('../core_logic');

describe('Tip Calculator Logic', () => {
    test('Calculates tip correctly for $50 bill and 15% tip', () => {
        const result = CalculatorLogic.calculateTip(50, 15, 1);
        expect(result.tipAmount).toBe(7.5);
        expect(result.total).toBe(57.5);
        expect(result.tipPerPerson).toBe(7.5);
        expect(result.totalPerPerson).toBe(57.5);
    });

    test('Splits bill correctly among 4 people', () => {
        const result = CalculatorLogic.calculateTip(100, 20, 4);
        expect(result.tipAmount).toBe(20);
        expect(result.total).toBe(120);
        expect(result.tipPerPerson).toBe(5);
        expect(result.totalPerPerson).toBe(30);
    });

    test('Handles 0% tip correctly', () => {
        const result = CalculatorLogic.calculateTip(100, 0, 1);
        expect(result.tipAmount).toBe(0);
        expect(result.total).toBe(100);
    });
});
