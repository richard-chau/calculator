const CalculatorLogic = require('../core_logic');

describe('Commission Calculator Logic', () => {
    test('Simple Commission calculation', () => {
        const res = CalculatorLogic.calculateCommission(10000, 5, 2000);
        expect(res.commission).toBe(500);
        expect(res.total).toBe(2500);
    });

    test('Tiered Commission calculation', () => {
        const tiers = [
            { limit: 10000, rate: 5 },
            { limit: 20000, rate: 10 },
            { limit: Infinity, rate: 15 }
        ];
        const res = CalculatorLogic.calculateTieredCommission(25000, tiers, 0);
        // 10000 * 0.05 = 500
        // (20000 - 10000) * 0.10 = 1000
        // (25000 - 20000) * 0.15 = 750
        // Total = 500 + 1000 + 750 = 2250
        expect(res.commission).toBe(2250);
    });
});
