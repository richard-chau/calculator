const CalculatorLogic = require('../core_logic');

describe('Savings Calculator Logic', () => {
    test('calculates basic savings correctly', () => {
        // 1000 at 5% for 10 years, 100/mo contribution, no tax, no inflation
        // This uses the step-by-step monthly interest addition in calculateSavings
        const res = CalculatorLogic.calculateSavings(1000, 10, 5, 100, 0, 0);
        
        // P=1000, t=10, r=0.05, c=100
        // Approx: 1000 * (1 + 0.05/12)^120 + 100 * ((1 + 0.05/12)^120 - 1) / (0.05/12)
        // Part 1: 1647.01
        // Part 2: 15528.23
        // Total: 17175.24
        // Note: My implementation adds interest THEN contribution or vice-versa? 
        // Let's check: interest = balance * monthlyRate; balance += taxedInterest + c;
        // This is "end of period" contribution but interest on existing balance.
        
        expect(res.totalValue).toBeCloseTo(17175.24, 0);
        expect(res.totalPrincipal).toBe(1000 + 100 * 120);
    });

    test('calculates savings with tax', () => {
        // 1000 at 5% for 10 years, 100/mo contribution, 25% tax on interest
        const res = CalculatorLogic.calculateSavings(1000, 10, 5, 100, 25, 0);
        expect(res.totalValue).toBeCloseTo(15986.65, 1);
    });

    test('calculates real value with inflation', () => {
        // 1000 at 5% for 10 years, 100/mo contribution, 3% inflation
        const res = CalculatorLogic.calculateSavings(1000, 10, 5, 100, 0, 3);
        expect(res.realValue).toBeCloseTo(12728.49, 1);
    });
});
