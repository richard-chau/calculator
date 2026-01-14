const CalculatorLogic = require('../core_logic');

describe('Simple Interest Calculator Logic', () => {
    test('calculates simple interest correctly', () => {
        const p = 10000;
        const r = 5;
        const t = 10;
        const res = CalculatorLogic.calculateSimpleInterest(p, r, t);
        
        // I = P * r * t = 10000 * 0.05 * 10 = 5000
        // A = P + I = 10000 + 5000 = 15000
        expect(res.interest).toBe(5000);
        expect(res.total).toBe(15000);
    });

    test('calculates simple interest with decimals', () => {
        const p = 1000;
        const r = 3.5;
        const t = 2;
        const res = CalculatorLogic.calculateSimpleInterest(p, r, t);
        
        // I = 1000 * 0.035 * 2 = 70
        expect(res.interest).toBe(70);
        expect(res.total).toBe(1070);
    });
});
