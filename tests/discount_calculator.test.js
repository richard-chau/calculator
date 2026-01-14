const CalculatorLogic = require('../core_logic');

describe('Discount Calculator Logic', () => {
    test('calculates discount correctly', () => {
        const p = 100;
        const d = 20;
        const res = CalculatorLogic.calculateDiscount(p, d);
        expect(res.savings).toBe(20);
        expect(res.finalPrice).toBe(80);
    });

    test('calculates discount with decimals', () => {
        const p = 49.99;
        const d = 15;
        const res = CalculatorLogic.calculateDiscount(p, d);
        expect(res.savings).toBeCloseTo(7.4985, 4);
        expect(res.finalPrice).toBeCloseTo(42.4915, 4);
    });
});
