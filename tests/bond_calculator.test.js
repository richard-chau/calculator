const CalculatorLogic = require('../core_logic');

describe('Bond Calculator Logic', () => {
    test('Standard bond: $1000 face, 5% coupon, 10yr, 6% yield, semi-annual', () => {
        const res = CalculatorLogic.calculateBond(1000, 5, 10, 6, 2);
        
        expect(res.price).toBeCloseTo(925.61, 2);
        expect(res.totalPayment).toBe(1500); // 1000 + 10 * 50
        expect(res.currentYield).toBeCloseTo(5.40, 2); // 50 / 925.61 = 0.054018
    });

    test('Zero coupon bond: $1000 face, 0% coupon, 5yr, 5% yield, annual', () => {
        const res = CalculatorLogic.calculateBond(1000, 0, 5, 5, 1);
        
        // Price = 1000 / (1.05)^5 = 1000 / 1.27628 = 783.53
        expect(res.price).toBeCloseTo(783.53, 2);
    });
});
